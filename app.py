"""
app.py
---------------------------------------------------
AI Voice Agent
FastAPI Backend
---------------------------------------------------
"""

from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from config import settings
from logger import logger

from utils.helper import (
    create_directories,
    generate_session_id,
    clean_text,
)

from utils.conversation import ConversationManager
from utils.groq_assistant import GroqAssistant


# --------------------------------------------------
# Create Required Directories
# --------------------------------------------------

create_directories()


# --------------------------------------------------
# FastAPI App
# --------------------------------------------------

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
)


# --------------------------------------------------
# Static Files
# --------------------------------------------------

app.mount(
    "/static",
    StaticFiles(directory="static"),
    name="static"
)


templates = Jinja2Templates(
    directory="templates"
)


# --------------------------------------------------
# AI Objects
# --------------------------------------------------

conversation_manager = ConversationManager()

groq = GroqAssistant()


# --------------------------------------------------
# Home Page
# --------------------------------------------------

@app.get("/", response_class=HTMLResponse)
async def home(request: Request):

    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={}
    )


# --------------------------------------------------
# Chat Endpoint
# --------------------------------------------------

@app.post("/chat")
async def chat(data: dict):

    try:

        user_message = clean_text(
            data.get("message", "")
        )

        session_id = data.get(
            "session_id"
        )

        if not session_id:

            session_id = generate_session_id()

            conversation_manager.create_session(
                session_id
            )

        if user_message == "":

            return JSONResponse(
                status_code=400,
                content={
                    "error": "Empty message."
                }
            )

        logger.info(
            f"User : {user_message}"
        )

        conversation_manager.add_user_message(
            session_id,
            user_message
        )

        messages = conversation_manager.get_messages(
            session_id
        )

        ai_response = groq.generate_response(
            messages
        )

        conversation_manager.add_assistant_message(
            session_id,
            ai_response
        )

        logger.info(
            f"Assistant : {ai_response}"
        )

        return {

            "session_id": session_id,

            "response": ai_response

        }

    except Exception as e:

        logger.exception(e)

        return JSONResponse(

            status_code=500,

            content={

                "error": str(e)

            }

        )


# --------------------------------------------------
# New Conversation
# --------------------------------------------------

@app.post("/new-chat")
async def new_chat(data: dict = {}):

    old_session = data.get("session_id")

    if old_session:

        conversation_manager.delete_session(old_session)

    session_id = generate_session_id()

    conversation_manager.create_session(session_id)

    return {

        "session_id": session_id

    }


# --------------------------------------------------
# Health Check
# --------------------------------------------------

@app.get("/health")
async def health():

    return {

        "status": "Running",

        "application": settings.APP_NAME,

        "version": settings.APP_VERSION

    }