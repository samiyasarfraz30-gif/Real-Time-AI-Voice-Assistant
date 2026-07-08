# 🎙️ Real-Time AI Voice Assistant

A Real-Time AI Voice Assistant developed using **FastAPI**, **Groq Cloud API**, **Speech Recognition**, and **Text-to-Speech**. The assistant allows users to have natural voice conversations through a web interface.

---

## 📌 Features

- 🎤 Real-time Voice Input
- 📝 Speech-to-Text (STT)
- 🤖 AI Responses using Groq Cloud API
- 🔊 Text-to-Speech (TTS)
- 💬 Conversation Memory
- 📞 Start / End Call
- 🔄 New Conversation
- ⏱️ Live Call Timer
- 🌐 FastAPI Web Application
- 🔐 Secure API Key using Environment Variables

---

## 🏗️ Project Architecture

```
User
   │
   ▼
Browser Microphone
   │
   ▼
Speech Recognition (STT)
   │
   ▼
FastAPI Backend
   │
   ▼
Conversation Manager
   │
   ▼
Groq Cloud API (LLM)
   │
   ▼
AI Response
   │
   ▼
Text-to-Speech
   │
   ▼
Browser Speaker
```

---

## 📁 Folder Structure

```
Real-Time-AI-Voice-Assistant
│
├── static/
│   ├── css/
│   └── js/
│
├── templates/
│   └── index.html
│
├── utils/
│   ├── conversation.py
│   ├── groq_assistant.py
│   ├── helper.py
│   └── prompts.py
│
├── app.py
├── config.py
├── logger.py
├── requirements.txt
├── .env.example
├── README.md
└── .gitignore
```

---

## 🛠️ Technologies Used

- Python 3.x
- FastAPI
- HTML
- CSS
- JavaScript
- Groq Cloud API
- Web Speech API
- Speech Synthesis API
- Jinja2
- Uvicorn

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/Real-Time-AI-Voice-Assistant.git
```

### Move into Project

```bash
cd Real-Time-AI-Voice-Assistant
```

### Create Virtual Environment

```bash
python -m venv env
```

### Activate Environment

Windows

```bash
env\Scripts\activate
```

Linux / macOS

```bash
source env/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 🔑 Configure Environment Variables

Create a file named `.env`

```
GROQ_API_KEY=YOUR_GROQ_API_KEY
```

---

## ▶️ Run the Application

```bash
uvicorn app:app --reload
```

Open your browser:

```
http://127.0.0.1:8000
```

---

## 📸 Screenshots

Add screenshots here:

- Home Screen
- Voice Conversation
- AI Response
- Active Call

---

## 🎥 Demo Video

(Add your demo video link here)

---

## 📊 Future Improvements

- Wake Word Detection
- Real-time Streaming Audio
- Multi-language Support
- User Authentication
- Voice Selection
- Mobile Application
