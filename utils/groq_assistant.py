"""
groq_assistant.py
--------------------------------------------------
Groq LLM Integration
--------------------------------------------------
"""

from groq import Groq

from config import settings
from logger import logger


class GroqAssistant:

    def __init__(self):

        self.client = Groq(
            api_key=settings.GROQ_API_KEY
        )

    def generate_response(self, messages):

        try:

            completion = self.client.chat.completions.create(

                model=settings.MODEL_NAME,

                messages=messages,

                temperature=settings.TEMPERATURE,

                max_tokens=settings.MAX_TOKENS,

            )

            response = completion.choices[0].message.content

            logger.info("Groq response generated successfully.")

            return response

        except Exception as e:

            logger.exception(e)

            return (
                "I'm sorry, "
                "I couldn't process your request."
            )