from __future__ import annotations

import httpx
import logging
import json
from datetime import datetime, timezone
from typing import Any, Dict, Optional

from app.core.config import settings
from app.domain.schemas import (
    GenerateLessonRequest,
    GenerateSlidesRequest,
    GenerateEvaluationRequest,
)

logger = logging.getLogger(__name__)


class GenerationService:
    def __init__(self) -> None:
        self.timeout = settings.N8N_TIMEOUT

    async def _post_to_n8n(self, url: str, payload: Dict[str, Any]) -> Dict[str, Any]:
        """
        Generic method to send POST requests to N8N webhooks.
        """
        try:
            async with httpx.AsyncClient(timeout=self.timeout) as client:
                response = await client.post(
                    url,
                    json=payload,
                    headers={
                        "Content-Type": "application/json",
                        "User-Agent": "AssistenteEducacional-Backend/1.0",
                    },
                )
                response.raise_for_status()
                
                try:
                    return response.json()
                except json.JSONDecodeError as e:
                    logger.error(f"Failed to decode JSON response from N8N: {response.text[:500]}")
                    raise ValueError(f"Invalid JSON response from N8N: {str(e)}")

        except httpx.TimeoutException as e:
            logger.error(f"Timeout connecting to N8N: {url}")
            raise TimeoutError(f"Request to N8N timed out after {self.timeout}s") from e
        except httpx.HTTPStatusError as e:
            logger.error(f"HTTP error from N8N: {e.response.status_code} - {e.response.text}")
            raise ConnectionError(f"N8N returned error {e.response.status_code}") from e
        except httpx.RequestError as e:
            logger.error(f"Connection error to N8N: {str(e)}")
            raise ConnectionError(f"Failed to connect to N8N: {str(e)}")
        except Exception as e:
            logger.error(f"Unexpected error calling N8N: {str(e)}")
            raise ValueError(f"Unexpected error: {str(e)}")

    async def generate_lesson(self, request: GenerateLessonRequest) -> Dict[str, Any]:
        """
        Generates a lesson plan via N8N.
        """
        payload = {
            "titulo": request.title,
            "disciplina": request.subject,
            "serie": request.grade,
            "tema": request.topic,
            "duracao": f"{request.duration} minutos",
            "objetivo": request.objectives or "",
            "tipo_aula": request.lesson_type,
            "nivel_dificuldade": request.difficulty,
            "quantidade_alunos": request.students_count,
            "incluir_atividades": request.include_activities,
            "incluir_materiais": request.include_materials,
            "incluir_avaliacao": request.include_assessment,
            "instrucoes_personalizadas": request.custom_instructions or "",
            "data_solicitacao": datetime.now(timezone.utc).isoformat(),
            "origem": "backend-api",
            "timestamp": int(datetime.now(timezone.utc).timestamp() * 1000),
        }

        logger.info(f"Generating lesson: {request.title} for {request.subject}")
        response = await self._post_to_n8n(settings.N8N_LESSON_WEBHOOK, payload)
        return self._normalize_lesson_response(response)

    async def generate_slides(self, request: GenerateSlidesRequest) -> Dict[str, Any]:
        """
        Generates slides via N8N.
        """
        payload = {
            "title": request.title,
            "subject": request.subject,
            "topic": request.topic,
            "audience": request.audience,
            "slideStyle": request.slide_style,
            "colorScheme": request.color_scheme,
            "slideCount": request.slide_count,
            "includeImages": request.include_images,
            "includeDiagrams": request.include_diagrams,
            "includeExamples": request.include_examples,
            "includeSummary": request.include_summary,
            "customInstructions": request.custom_instructions,
            "timestamp": datetime.now(timezone.utc).isoformat(),
        }

        logger.info(f"Generating slides: {request.title}")
        response = await self._post_to_n8n(settings.N8N_SLIDES_WEBHOOK, payload)
        return self._normalize_slides_response(response)

    async def generate_evaluation(self, request: GenerateEvaluationRequest) -> Dict[str, Any]:
        """
        Generates an evaluation activity via N8N.
        """
        # Logic extracted from EvaluationActivityCreator.py
        
        # Determine subject and grade if not provided
        subject = request.subject
        grade = request.grade
        if not subject or not grade:
            inferred_subject, inferred_grade = self._extract_subject_and_grade(request.class_name)
            subject = subject or inferred_subject
            grade = grade or inferred_grade

        activity_info = self._map_activity_type_to_portuguese(request.type)

        payload = {
            "disciplina": subject,
            "serie": grade,
            "tema": request.title,
            "objetivo": request.description or f"Criar {activity_info['tipo'].lower()} sobre {request.title}",
            "tipo_atividade": activity_info["tipo"],
            "caracteristica": activity_info["caracteristica"],
            "metodologia": activity_info["metodologia"],
            "turma": request.class_name,
            "data_entrega": request.due_date,
            "duracao": "60 minutos",
            "dificuldade": request.difficulty,
            "incluir_rubrica": request.include_rubric,
            "incluir_gabarito": request.include_answer_key,
            "instrucoes_customizadas": request.custom_instructions,
            "origem": "backend-api",
            "metadata": {
                "timestamp": datetime.now(timezone.utc).isoformat(),
                "tipo_frontend": request.type,
            },
        }

        logger.info(f"Generating evaluation: {request.title}")
        response = await self._post_to_n8n(settings.N8N_EVALUATION_WEBHOOK, payload)
        return self._normalize_evaluation_response(response)

    # --- Helpers ---

    def _extract_subject_and_grade(self, class_name: str) -> tuple[str, str]:
        """Extracts subject and grade from class name (simple heuristic)."""
        parts = class_name.split()
        if len(parts) >= 2:
            grade = f"{parts[0]} {parts[1]}"
        else:
            grade = class_name

        if " - " in class_name:
            subject = class_name.split(" - ")[1].strip()
        else:
            subject = "Multidisciplinar"
        
        return subject, grade

    def _map_activity_type_to_portuguese(self, activity_type: str) -> Dict[str, str]:
        type_mapping = {
            "homework": {
                "tipo": "Tarefa de Casa",
                "caracteristica": "Atividade para fixação de conteúdo e prática individual",
                "metodologia": "Aprendizagem autodirigida com orientações claras",
            },
            "exam": {
                "tipo": "Avaliação (Prova)",
                "caracteristica": "Instrumento de avaliação somativa formal",
                "metodologia": "Avaliação individual com critérios objetivos e subjetivos",
            },
            "project": {
                "tipo": "Trabalho/Projeto",
                "caracteristica": "Atividade colaborativa de aplicação prática",
                "metodologia": "Aprendizagem Baseada em Projetos (PBL)",
            },
            "review": {
                "tipo": "Atividade de Revisão",
                "caracteristica": "Consolidação e revisão de conteúdos",
                "metodologia": "Revisão ativa com exercícios variados",
            },
        }
        return type_mapping.get(activity_type, type_mapping["homework"])

    def _normalize_lesson_response(self, raw: Dict[str, Any]) -> Dict[str, Any]:
        if not isinstance(raw, dict):
            return {"plano_aula": None, "raw": raw}
        
        data = raw.get("data")
        plano = None
        
        if isinstance(data, dict) and "plano_aula" in data:
            plano = data.get("plano_aula")
        elif "plano_aula" in raw:
            plano = raw.get("plano_aula")
        elif isinstance(data, dict):
             plano = data.get("result") or data.get("lesson_plan") or data.get("plano")
             
        return {"plano_aula": plano, "raw": raw}

    def _normalize_slides_response(self, raw: Dict[str, Any]) -> Dict[str, Any]:
        if not isinstance(raw, dict):
             return {"apresentacao": None, "raw": raw}
        
        data = raw.get("data")
        apresentacao = None
        
        if isinstance(data, dict) and "apresentacao" in data:
            apresentacao = data.get("apresentacao")
        elif "apresentacao" in raw:
            apresentacao = raw.get("apresentacao")
        elif isinstance(data, dict):
            apresentacao = data.get("result") or data.get("slides") or data.get("presentation")
            
        return {"apresentacao": apresentacao, "raw": raw}

    def _normalize_evaluation_response(self, raw: Dict[str, Any]) -> Dict[str, Any]:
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
