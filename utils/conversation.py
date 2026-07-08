"""
conversation.py
--------------------------------------------------
Session-based Conversation Memory Manager
--------------------------------------------------
"""

from typing import Dict, List

from utils.prompts import SYSTEM_PROMPT


class ConversationManager:
    """
    Manages conversation history for each user session.
    """

    # Maximum number of conversation messages
    # (excluding the system prompt)
    MAX_HISTORY = 20

    def __init__(self):

        self.sessions: Dict[str, List[dict]] = {}

    # --------------------------------------------------
    # Create Session
    # --------------------------------------------------

    def create_session(self, session_id: str):

        self.sessions[session_id] = [

            {

                "role": "system",

                "content": SYSTEM_PROMPT

            }

        ]

    # --------------------------------------------------
    # Check Session
    # --------------------------------------------------

    def session_exists(self, session_id: str) -> bool:

        return session_id in self.sessions

    # --------------------------------------------------
    # Add User Message
    # --------------------------------------------------

    def add_user_message(self, session_id: str, message: str):

        if not self.session_exists(session_id):

            self.create_session(session_id)

        self.sessions[session_id].append(

            {

                "role": "user",

                "content": message

            }

        )

        self._trim_history(session_id)

    # --------------------------------------------------
    # Add Assistant Message
    # --------------------------------------------------

    def add_assistant_message(self, session_id: str, message: str):

        if not self.session_exists(session_id):

            self.create_session(session_id)

        self.sessions[session_id].append(

            {

                "role": "assistant",

                "content": message

            }

        )

        self._trim_history(session_id)

    # --------------------------------------------------
    # Get Messages
    # --------------------------------------------------

    def get_messages(self, session_id: str):

        if not self.session_exists(session_id):

            self.create_session(session_id)

        return self.sessions[session_id]

    # --------------------------------------------------
    # Clear Session
    # --------------------------------------------------

    def clear_session(self, session_id: str):

        self.create_session(session_id)

    # --------------------------------------------------
    # Delete Session
    # --------------------------------------------------

    def delete_session(self, session_id: str):

        if self.session_exists(session_id):

            del self.sessions[session_id]

    # --------------------------------------------------
    # Get Active Sessions
    # --------------------------------------------------

    def get_all_sessions(self):

        return list(self.sessions.keys())

    # --------------------------------------------------
    # Trim Conversation History
    # --------------------------------------------------

    def _trim_history(self, session_id: str):

        history = self.sessions[session_id]

        system_prompt = history[0]

        messages = history[1:]

        if len(messages) > self.MAX_HISTORY:

            messages = messages[-self.MAX_HISTORY:]

        self.sessions[session_id] = [

            system_prompt,

            *messages

        ]