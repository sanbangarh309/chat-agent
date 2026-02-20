# 🧠 Local AI Chat App (React + Flask + LM Studio)

A simple, production-style **local AI chat application** built with:

- ⚛️ React (frontend UI)
- 🐍 Flask (backend API)
- 🧠 LM Studio (local LLM – no OpenAI key needed)
- 💾 Chat history persistence (per user session)
- 🔁 Streaming responses (real-time typing effect)

---

## ✨ Features

- ✅ Local LLM via LM Studio (no cloud, no API costs)
- ✅ User sessions (each user has their own chat history)
- ✅ Persistent chat history (stored on disk)
- ✅ Streaming responses (token-by-token)
- ✅ Simple REST API
- ✅ Ready for extension (DB agent, tools, etc.)

---

## 🧩 Tech Stack

- **Frontend**: React (Vite)
- **Backend**: Flask + LangChain
- **LLM**: LM Studio (e.g. Qwen2.5-7B-Instruct, Gemma)
- **Protocol**: OpenAI-compatible local API

---

## 📦 Project Structure

```txt
simple-chat-ui/        # React frontend
simple-chat-api/       # Flask backend
  ├── app.py
  ├── storage.py
  ├── data/            # persisted chat history (ignored by git)

---

## 🚀 Full Setup (From Scratch)
```bash
curl http://localhost:1234/v1/models
cd simple-chat-api
python3 -m venv venv
source venv/bin/activate
pip install flask flask-cors langchain-openai
python app.py

cd simple-chat-ui
npm install
npm run dev

---

## 🧑‍💻 Author

Built by Sandeep  
Local AI. Full control. 🚀