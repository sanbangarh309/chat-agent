import { useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";

const SESSION_ID_KEY = "chat_session_id";

function getSessionId() {
  let id = localStorage.getItem(SESSION_ID_KEY);
  if (!id) {
    id = uuidv4();
    localStorage.setItem(SESSION_ID_KEY, id);
  }
  return id;
}

function App() {
  const sessionId = useRef(getSessionId());
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [streamingReply, setStreamingReply] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/api/history/${sessionId.current}`)
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch(() => {});
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setStreamingReply("");

    const response = await fetch(`http://localhost:5000/api/chat/${sessionId.current}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMsg.content }),
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let botText = "";

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const tokens = chunk.split("\n\n").filter(Boolean);

      for (const t of tokens) {
        if (t.startsWith("data: ")) {
          const token = t.replace("data: ", "");
          botText += token;
          setStreamingReply(botText);
        }
      }
    }

    setMessages((prev) => [...prev, { role: "assistant", content: botText }]);
    setStreamingReply("");
  };

  return (
    <div style={{ maxWidth: 700, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>💬 Simple Chat Agent (Streaming)</h2>

      <div style={{ border: "1px solid #ddd", padding: 10, height: 400, overflowY: "auto" }}>
        {messages.map((m, i) => (
          <div key={i} style={{ margin: "8px 0" }}>
            <b>{m.role === "user" ? "You" : "Bot"}:</b> {m.content}
          </div>
        ))}
        {streamingReply && (
          <div style={{ margin: "8px 0", color: "#555" }}>
            <b>Bot:</b> {streamingReply}
          </div>
        )}
      </div>

      <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type your message..."
          style={{ flex: 1, padding: 8 }}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;