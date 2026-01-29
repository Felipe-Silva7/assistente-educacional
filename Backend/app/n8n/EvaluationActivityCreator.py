from dataclasses import dataclass, asdict
from typing import Optional, List, Dict, Any
import httpx
from datetime import datetime, timezone
import logging

logger = logging.getLogger(__name__)


@dataclass
class EvaluationActivityRequest:
    """Data model for evaluative activity request"""
    title: str
    class_name: str  # class/group (9th Year A, etc)
    type: str  # homework, exam, project, review
    due_date: str  # delivery date
    description: str
    subject: Optional[str] = None  # subject inferred from class
    grade: Optional[str] = None  # grade inferred from class
    difficulty: str = "intermediate"
    include_rubric: bool = True
    include_answer_key: bool = True
    custom_instructions: Optional[str] = None


class EvaluationActivityCreator:
    """
    Evaluative activity generator integrated with N8N.
    Performs vector search in BNCC and generates contextualized pedagogical activities.
    """

    def __init__(self, webhook_url: str = None):
        """
        Initializes the activity generator.
        
        Args:
            webhook_url: N8N webhook URL. If None, uses default URL.
        """
        self.webhook_url = webhook_url or "https://planoaula.app.n8n.cloud/webhook/evaluation-activity"
        self.timeout = 120.0  # 2 minutes for generation

    def _extract_subject_and_grade(self, class_name: str) -> tuple[str, str]:
        """
        Extracts subject and grade from class name.
        
        Examples:
            "9º Ano A" -> ("Matemática", "9º ano")
            "8º Ano B - Ciências" -> ("Ciências", "8º ano")
        """
        # Extracts grade
        grade = class_name.split()[0] + " " + class_name.split()[1]
        
        # Tries to extract subject from class name
        if " - " in class_name:
            subject = class_name.split(" - ")[1].strip()
        else:
            # Default subject (can be customized)
            subject = "Multidisciplinar"
        
        return subject, grade

    def _map_activity_type_to_portuguese(self, activity_type: str) -> Dict[str, str]:
        """Maps activity types to pedagogical terms in Portuguese"""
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
        Builds the payload to send to N8N following the flow structure.
        """
        # Extracts subject and grade
        subject, grade = self._extract_subject_and_grade(request.class_name)
        if request.subject:
            subject = request.subject
        if request.grade:
            grade = request.grade

        # Maps activity type
        activity_info = self._map_activity_type_to_portuguese(request.type)

        # Assembles the payload following N8N flow pattern
        payload = {
            "disciplina": subject,
            "serie": grade,
            "tema": request.title,
            "objetivo": request.description or f"Criar {activity_info['tipo'].lower()} sobre {request.title}",
            
            # Activity specific information
            "tipo_atividade": activity_info["tipo"],
            "caracteristica": activity_info["caracteristica"],
            "metodologia": activity_info["metodologia"],
            
            # Metadata
            "turma": request.class_name,
            "data_entrega": request.due_date,
            "duracao": "60 minutos",  # default for evaluative activities
            "dificuldade": request.difficulty,
            
            # Generation flags
            "incluir_rubrica": request.include_rubric,
            "incluir_gabarito": request.include_answer_key,
            "instrucoes_customizadas": request.custom_instructions,
            
            # Tracking metadata
            "origem": "evaluation_activity_creator",
            "metadata": {
                "timestamp": datetime.now(timezone.utc).isoformat() + "Z",
                "tipo_frontend": request.type
            }
        }

        return payload

    async def generate_activity_async(
        self, 
        request: EvaluationActivityRequest
    ) -> Dict[str, Any]:
        """
        Generates evaluative activity asynchronously via N8N.
        
        Args:
            request: Activity data to be generated
            
        Returns:
            N8N response with the generated activity
            
        Raises:
            TimeoutError: If generation exceeds timeout
            ConnectionError: If there is a connection error
            ValueError: If response is invalid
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
        Synchronous version of activity generation.
        
        Args:
            request: Activity data to be generated
            
        Returns:
            N8N response with the generated activity
        """
        import asyncio
        return asyncio.run(self.generate_activity_async(request))
