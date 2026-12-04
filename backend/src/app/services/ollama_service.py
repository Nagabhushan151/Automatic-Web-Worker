# Ollama/Qwen3:8B integration. We will write this together.

import httpx

from src.app.config import settings


class OllamaService:

    def __init__(self):
        self.base_url = settings.OLLAMA_BASE_URL.rstrip("/")
        self.model = settings.OLLAMA_MODEL

    async def generate_response(self, message: str) -> str:
        """
        Send a user message to the local Ollama model
        and return the generated response.
        """

        url = f"{self.base_url}/api/chat"

        payload = {
            "model": self.model,
            "messages": [
                {
                    "role": "user",
                    "content": message,
                }
            ],
            "stream": False,
        }

        try:
            async with httpx.AsyncClient(timeout=180.0) as client:
                response = await client.post(
                    url,
                    json=payload,
                )

                response.raise_for_status()

                result = response.json()

                return result["message"]["content"]

        except httpx.ConnectError as exc:
            raise RuntimeError(
                "Cannot connect to Ollama. "
                "Make sure Ollama is running."
            ) from exc

        except httpx.TimeoutException as exc:
            raise RuntimeError(
                "Ollama response timed out."
            ) from exc

        except httpx.HTTPStatusError as exc:
            raise RuntimeError(
                f"Ollama returned HTTP error: {exc.response.status_code}"
            ) from exc

        except (KeyError, ValueError) as exc:
            raise RuntimeError(
                "Received an invalid response from Ollama."
            ) from exc


ollama_service = OllamaService()
