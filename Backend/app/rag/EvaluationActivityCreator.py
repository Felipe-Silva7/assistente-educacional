from dataclasses import dataclass, asdict
from typing import Optional, List, Dict, Any
import httpx
from datetime import datetime
import logging

logger = logging.getLogger(__name__)


@dataclass
class EvaluationActivityRequest:
    """Modelo de dados para requisição de atividade avaliativa"""
    title: str
    class_name: str  # classe/turma (9º Ano A, etc)
    type: str  # homework, exam, project, review
    due_date: str  # data de entrega
    description: str
    subject: Optional[str] = None  # disciplina inferida da turma
    grade: Optional[str] = None  # série inferida da turma
    difficulty: str = "intermediate"
    include_rubric: bool = True
    include_answer_key: bool = True
    custom_instructions: Optional[str] = None


class EvaluationActivityCreator:
    """
    Gerador de atividades avaliativas integrado com N8N.
    Faz busca vetorial na BNCC e gera atividades pedagógicas contextualizadas.
    """

    def __init__(self, webhook_url: str = None):
        """
        Inicializa o gerador de atividades.
        
        Args:
            webhook_url: URL do webhook N8N. Se None, usa a URL padrão.
        """
        self.webhook_url = webhook_url or "https://planoaula.app.n8n.cloud/webhook/evaluation-activity"
        self.timeout = 120.0  # 2 minutos para geração

    def _extract_subject_and_grade(self, class_name: str) -> tuple[str, str]:
        """
        Extrai disciplina e série do nome da turma.
        
        Exemplos:
            "9º Ano A" -> ("Matemática", "9º ano")
            "8º Ano B - Ciências" -> ("Ciências", "8º ano")
        """
        # Extrai série
        grade = class_name.split()[0] + " " + class_name.split()[1]
        
        # Tenta extrair disciplina do nome da turma
        if " - " in class_name:
            subject = class_name.split(" - ")[1].strip()
        else:
            # Disciplina padrão (pode ser customizado)
            subject = "Multidisciplinar"
        
        return subject, grade

    def _map_activity_type_to_portuguese(self, activity_type: str) -> Dict[str, str]:
        """Mapeia tipos de atividade para termos pedagógicos em português"""
        type_mapping = {
            "homework": {
                "tipo": "Tarefa de Casa",
                "caracteristica": "Atividade para fixação de conteúdo e prática individual",
                "metodologia": "Aprendizagem autodirigida com orientações claras"
            },
            "exam": {
                "tipo": "Avaliação (Prova)",
                "caracteristica": "Instrumento de avaliação somativa formal",
                "metodologia": "Avaliação individual com critérios objetivos e subjetivos"
            },
            "project": {
                "tipo": "Trabalho/Projeto",
                "caracteristica": "Atividade colaborativa de aplicação prática",
                "metodologia": "Aprendizagem Baseada em Projetos (PBL)"
            },
            "review": {
                "tipo": "Atividade de Revisão",
                "caracteristica": "Consolidação e revisão de conteúdos",
                "metodologia": "Revisão ativa com exercícios variados"
            }
        }
        return type_mapping.get(activity_type, type_mapping["homework"])

    def _build_n8n_payload(self, request: EvaluationActivityRequest) -> Dict[str, Any]:
        """
        Constrói o payload para envio ao N8N seguindo a estrutura do fluxo.
        """
        # Extrai disciplina e série
        subject, grade = self._extract_subject_and_grade(request.class_name)
        if request.subject:
            subject = request.subject
        if request.grade:
            grade = request.grade

        # Mapeia tipo de atividade
        activity_info = self._map_activity_type_to_portuguese(request.type)

        # Monta o payload seguindo o padrão do fluxo N8N
        payload = {
            "disciplina": subject,
            "serie": grade,
            "tema": request.title,
            "objetivo": request.description or f"Criar {activity_info['tipo'].lower()} sobre {request.title}",
            
            # Informações específicas da atividade
            "tipo_atividade": activity_info["tipo"],
            "caracteristica": activity_info["caracteristica"],
            "metodologia": activity_info["metodologia"],
            
            # Metadados
            "turma": request.class_name,
            "data_entrega": request.due_date,
            "duracao": "60 minutos",  # padrão para atividades avaliativas
            "dificuldade": request.difficulty,
            
            # Flags de geração
            "incluir_rubrica": request.include_rubric,
            "incluir_gabarito": request.include_answer_key,
            "instrucoes_customizadas": request.custom_instructions,
            
            # Metadados de rastreamento
            "origem": "evaluation_activity_creator",
            "metadata": {
                "timestamp": datetime.utcnow().isoformat() + "Z",
                "tipo_frontend": request.type
            }
        }

        return payload

    async def generate_activity_async(
        self, 
        request: EvaluationActivityRequest
    ) -> Dict[str, Any]:
        """
        Gera atividade avaliativa de forma assíncrona via N8N.
        
        Args:
            request: Dados da atividade a ser gerada
            
        Returns:
            Resposta do N8N com a atividade gerada
            
        Raises:
            TimeoutError: Se a geração exceder o timeout
            ConnectionError: Se houver erro de conexão
            ValueError: Se a resposta for inválida
        """
        payload = self._build_n8n_payload(request)
        
        logger.info(f"Gerando atividade avaliativa: {request.title} ({request.type})")
        logger.debug(f"Payload N8N: {payload}")

        try:
            async with httpx.AsyncClient(timeout=self.timeout) as client:
                response = await client.post(
                    self.webhook_url,
                    json=payload,
                    headers={"Content-Type": "application/json"}
                )
                response.raise_for_status()
                result = response.json()
                
                logger.info(f"Atividade gerada com sucesso: {request.title}")
                return result

        except httpx.TimeoutException as e:
            logger.error(f"Timeout na geração: {e}")
            raise TimeoutError(
                f"A geração da atividade excedeu {self.timeout}s. "
                "Tente novamente ou simplifique a descrição."
            )
        except httpx.HTTPError as e:
            logger.error(f"Erro HTTP: {e}")
            raise ConnectionError(f"Erro ao conectar com N8N: {str(e)}")
        except Exception as e:
            logger.error(f"Erro inesperado: {e}")
            raise ValueError(f"Erro ao processar resposta: {str(e)}")

    def generate_activity(self, request: EvaluationActivityRequest) -> Dict[str, Any]:
        """
        Versão síncrona da geração de atividade.
        
        Args:
            request: Dados da atividade a ser gerada
            
        Returns:
            Resposta do N8N com a atividade gerada
        """
        import asyncio
        return asyncio.run(self.generate_activity_async(request))


# ============================================================================
# INTEGRAÇÃO COM FASTAPI (adicionar ao main.py)
# ============================================================================

"""
Adicione isso ao seu main.py existente:

from app.rag.EvaluationActivityCreator import (
    EvaluationActivityCreator, 
    EvaluationActivityRequest
)
from pydantic import BaseModel, Field

class GenerateEvaluationRequest(BaseModel):
    title: str
    class_name: str = Field(..., alias="class")
    type: str  # homework, exam, project, review
    due_date: str = Field(..., alias="dueDate")
    description: str
    subject: Optional[str] = None
    grade: Optional[str] = None
    difficulty: str = "intermediate"
    include_rubric: bool = Field(default=True, alias="includeRubric")
    include_answer_key: bool = Field(default=True, alias="includeAnswerKey")
    custom_instructions: Optional[str] = Field(default=None, alias="customInstructions")

    class Config:
        allow_population_by_field_name = True


def _normalize_evaluation_response(raw: dict) -> dict:
    '''Normaliza a resposta do N8N para atividades avaliativas'''
    if not isinstance(raw, dict):
        return {"atividade_avaliativa": None, "raw": raw}

    data = raw.get("data")
    atividade = None

    if isinstance(data, dict) and "atividade_avaliativa" in data:
        atividade = data.get("atividade_avaliativa")
    elif "atividade_avaliativa" in raw:
        atividade = raw.get("atividade_avaliativa")
    elif isinstance(data, dict):
        atividade = data.get("result") or data.get("evaluation") or data.get("atividade")

    return {"atividade_avaliativa": atividade, "raw": raw}


@app.post("/generate-evaluation")
async def generate_evaluation_endpoint(
    body: GenerateEvaluationRequest, 
    background_tasks: BackgroundTasks
):
    try:
        generator = EvaluationActivityCreator()
        
        eval_req = EvaluationActivityRequest(
            title=body.title,
            class_name=body.class_name,
            type=body.type,
            due_date=body.due_date,
            description=body.description,
            subject=body.subject,
            grade=body.grade,
            difficulty=body.difficulty,
            include_rubric=body.include_rubric,
            include_answer_key=body.include_answer_key,
            custom_instructions=body.custom_instructions
        )

        result = await generator.generate_activity_async(eval_req)
        normalized = _normalize_evaluation_response(result)

        return {
            "success": True,
            "data": normalized,
            "metadata": {
                "timestamp": datetime.utcnow().isoformat() + "Z",
                "activity_type": body.type,
                "class": body.class_name
            }
        }
    except TimeoutError as e:
        raise HTTPException(status_code=504, detail=str(e))
    except ConnectionError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
"""