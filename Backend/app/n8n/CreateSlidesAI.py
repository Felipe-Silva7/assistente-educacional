"""
Módulo para geração de apresentações de slides usando IA via N8N
"""

import httpx
from dataclasses import dataclass
from typing import Optional
import os
from datetime import datetime, timezone


@dataclass
class SlidesRequest:
    """Estrutura de dados para requisição de geração de slides"""
    title: str
    subject: str
    topic: str
    audience: str = "Estudantes"
    slide_style: str = "educational"
    color_scheme: str = "blue"
    slide_count: str = "15"
    include_images: bool = True
    include_diagrams: bool = True
    include_examples: bool = True
    include_summary: bool = True
    custom_instructions: Optional[str] = None


class CreateSlidesAI:
    """
    Classe para gerar apresentações de slides usando workflow N8N
    """
    
    def __init__(self, webhook_url: Optional[str] = None, timeout: int = 120):
        """
        Inicializa o gerador de slides
        
        Args:
            webhook_url: URL do webhook N8N. Se None, usa variável de ambiente N8N_SLIDES_WEBHOOK_URL
            timeout: Timeout em segundos para a requisição (padrão: 120s)
        """
        self.webhook_url = webhook_url or os.getenv(
            "N8N_SLIDES_WEBHOOK_URL",
            "https://brennovic08.app.n8n.cloud/webhook/CriadorDeSlide"
        )
        self.timeout = timeout
    
    def generate_slides(self, request: SlidesRequest) -> dict:
        """
        Gera uma apresentação de slides usando IA via N8N
        
        Args:
            request: Objeto SlidesRequest com os parâmetros da apresentação
            
        Returns:
            dict: Resposta do N8N com a estrutura da apresentação
            
        Raises:
            TimeoutError: Se a requisição exceder o timeout
            ConnectionError: Se houver erro de conexão
            ValueError: Se a resposta do N8N for inválida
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
            "timestamp": datetime.now(timezone.utc).isoformat() + "Z"
        }
        
        try:
            with httpx.Client(timeout=self.timeout) as client:
                response = client.post(
                    self.webhook_url,
                    json=payload,
                    headers={
                        "Content-Type": "application/json",
                        "User-Agent": "AssistenteEducacional/1.0"
                    }
                )
                
                # Verifica status HTTP
                response.raise_for_status()
                
                # Parse JSON
                result = response.json()
                
                # Validação básica da resposta
                if not isinstance(result, dict):
                    raise ValueError(f"Resposta inválida do N8N: esperado dict, recebido {type(result)}")
                
                # Log de sucesso (opcional)
                print(f"✅ Slides gerados com sucesso: {request.title}")
                
                return result
                
        except httpx.TimeoutException as e:
            raise TimeoutError(
                f"Timeout ao gerar slides após {self.timeout}s. "
                "A IA pode estar processando - tente novamente."
            ) from e
            
        except httpx.HTTPStatusError as e:
            raise ConnectionError(
                f"Erro HTTP {e.response.status_code} do N8N: {e.response.text}"
            ) from e
            
        except httpx.RequestError as e:
            raise ConnectionError(
                f"Erro de conexão com N8N: {str(e)}"
            ) from e
            
        except Exception as e:
            raise ValueError(f"Erro ao processar resposta do N8N: {str(e)}") from e
    
    async def generate_slides_async(self, request: SlidesRequest) -> dict:
        """
        Versão assíncrona do generate_slides
        
        Args:
            request: Objeto SlidesRequest com os parâmetros da apresentação
            
        Returns:
            dict: Resposta do N8N com a estrutura da apresentação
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
            "timestamp": datetime.now(timezone.utc).isoformat() + "Z"
        }
        
        try:
            async with httpx.AsyncClient(timeout=self.timeout) as client:
                response = await client.post(
                    self.webhook_url,
                    json=payload,
                    headers={
                        "Content-Type": "application/json",
                        "User-Agent": "AssistenteEducacional/1.0"
                    }
                )
                
                response.raise_for_status()
                result = response.json()
                
                if not isinstance(result, dict):
                    raise ValueError(f"Resposta inválida do N8N: esperado dict, recebido {type(result)}")
                
                print(f"✅ Slides gerados com sucesso (async): {request.title}")
                
                return result
                
        except httpx.TimeoutException as e:
            raise TimeoutError(
                f"Timeout ao gerar slides após {self.timeout}s"
            ) from e
            
        except httpx.HTTPStatusError as e:
            raise ConnectionError(
                f"Erro HTTP {e.response.status_code} do N8N: {e.response.text}"
            ) from e
            
        except httpx.RequestError as e:
            raise ConnectionError(
                f"Erro de conexão com N8N: {str(e)}"
            ) from e
            
        except Exception as e:
            raise ValueError(f"Erro ao processar resposta do N8N: {str(e)}") from e


# ============== EXEMPLO DE USO ==============

if __name__ == "__main__":
    # Teste básico
    generator = CreateSlidesAI()
    
    request = SlidesRequest(
        title="Introdução à Álgebra",
        subject="Matemática",
        topic="Equações de 1º grau",
        audience="Estudantes",
        slide_style="educational",
        color_scheme="blue",
        slide_count="15",
        include_examples=True,
        custom_instructions="Foco em exemplos práticos do cotidiano"
    )
    
    try:
        result = generator.generate_slides(request)
        print("\n📊 Apresentação gerada:")
        print(f"Título: {result.get('data', {}).get('apresentacao', {}).get('titulo')}")
        print(f"Slides: {len(result.get('data', {}).get('apresentacao', {}).get('slides', []))}")
    except Exception as e:
        print(f"❌ Erro: {e}")