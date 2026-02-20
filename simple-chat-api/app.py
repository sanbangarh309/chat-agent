from flask import Flask, request, Response, jsonify
from flask_cors import CORS
from langchain_openai import ChatOpenAI
import os
import json
from storage import load_history, save_history

app = Flask(__name__)
CORS(app)

llm = ChatOpenAI(
    model=os.getenv("LM_MODEL", "qwen2.5-7b-instruct"),
    openai_api_base=os.getenv("LM_STUDIO_BASE_URL", "http://localhost:1234/v1"), # Assuming LM Studio is running locally on port 1234
    openai_api_key="lm-studio",
    temperature=0.7,
    streaming=True,
)

SYSTEM_PROMPT = "You are a helpful, friendly assistant."

@app.route("/api/chat/<session_id>", methods=["POST"])
def chat(session_id):
    data = request.json
    message = data.get("message", "")

    history = load_history(session_id)

    messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    messages.extend(history)
    messages.append({"role": "user", "content": message})

    def stream():
        full_reply = ""

        for chunk in llm.stream(messages):
            token = chunk.content or ""
            full_reply += token
            yield f"data: {token}\n\n"

        history.append({"role": "user", "content": message})
        history.append({"role": "assistant", "content": full_reply})
        save_history(session_id, history)

    return Response(stream(), mimetype="text/event-stream")

@app.route("/api/history/<session_id>", methods=["GET"])
def get_history(session_id):
    return jsonify(load_history(session_id))

if __name__ == "__main__":
    app.run(port=5000, debug=True, threaded=True)