"""
Module for generating slide presentations using AI via N8N
"""

import httpx
from dataclasses import dataclass
from typing import Optional
import os
from datetime import datetime, timezone


@dataclass
class SlidesRequest:
    """Data structure for slide generation request"""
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
    Class to generate slide presentations using N8N workflow
    """
    
    def __init__(self, webhook_url: Optional[str] = None, timeout: int = 120):
        """
        Initializes the slide generator
        
        Args:
            webhook_url: N8N webhook URL. If None, uses environment variable N8N_SLIDES_WEBHOOK_URL
            timeout: Timeout in seconds for the request (default: 120s)
        """
        self.webhook_url = webhook_url or os.getenv(
            "N8N_SLIDES_WEBHOOK_URL",
            "https://brennovic08.app.n8n.cloud/webhook/CriadorDeSlide"
        )
        self.timeout = timeout
    
    def generate_slides(self, request: SlidesRequest) -> dict:
        """
        Generates a slide presentation using AI via N8N
        
        Args:
            request: SlidesRequest object with presentation parameters
            
        Returns:
            dict: N8N response with the presentation structure
            
        Raises:
            TimeoutError: If the request exceeds timeout
            ConnectionError: If there is a connection error
            ValueError: If the N8N response is invalid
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
                
                # Verify HTTP status
                response.raise_for_status()
                
                # Parse JSON
                result = response.json()
                
                # Basic response validation
                if not isinstance(result, dict):
                    raise ValueError(f"Resposta inválida do N8N: esperado dict, recebido {type(result)}")
                
                # Success log (optional)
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
        Asynchronous version of generate_slides
        
        Args:
            request: SlidesRequest object with presentation parameters
            
        Returns:
            dict: N8N response with the presentation structure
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


# ============== USAGE EXAMPLE ==============

if __name__ == "__main__":
    # Basic test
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