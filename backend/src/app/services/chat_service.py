
from src.app.services.ollama_service import ollama_service


class ChatService:

    async def process_message(self, message: str) -> str:
        """
        Process the user's message and generate
        an AI response using the local Ollama model.
        """

        cleaned_message = message.strip()

        if not cleaned_message:
            raise ValueError("Message cannot be empty.")

        assistant_response = await ollama_service.generate_response(
            cleaned_message
        )

        return assistant_response


chat_service = ChatService()
