"use client";
import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Bonjour Menny, bonjour Nadir, je suis votre assistant médical. Comment puis-je vous aider ?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bas = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bas.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function envoyer() {
    if (!input.trim() || loading) return;
    const newMessages: Message[] = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: newMessages }),
    });
    const data = await res.json();
    setMessages([...newMessages, { role: "assistant", content: data.reponse }]);
    setLoading(false);
  }

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#1a1a1a",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "system-ui, sans-serif",
      padding: "20px"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "420px",
        height: "90vh",
        backgroundColor: "#242424",
        borderRadius: "20px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(0,0,0,0.5)"
      }}>

        {/* Header */}
        <div style={{
          padding: "20px",
          borderBottom: "1px solid #333",
          display: "flex",
          alignItems: "center",
          gap: "12px"
        }}>
          <div style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            backgroundColor: "#e8650a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px"
          }}>🩺</div>
          <div>
            <div style={{ color: "#ffffff", fontWeight: "600", fontSize: "15px" }}>Assistant Médical</div>
            <div style={{ color: "#22c55e", fontSize: "12px", display: "flex", alignItems: "center", gap: "4px" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#22c55e", display: "inline-block" }}></span>
              En ligne
            </div>
          </div>
        </div>

        {/* Messages */}
        <div style={{
          flex: 1,
          overflowY: "auto",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "12px"
        }}>
          {messages.map((m, i) => (
            <div key={i} style={{
              display: "flex",
              justifyContent: m.role === "user" ? "flex-end" : "flex-start"
            }}>
              <div style={{
                maxWidth: "80%",
                padding: "10px 14px",
                borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                backgroundColor: m.role === "user" ? "#e8650a" : "#2e2e2e",
                color: m.role === "user" ? "#ffffff" : "#e0e0e0",
                fontSize: "14px",
                lineHeight: "1.5",
                whiteSpace: "pre-wrap"
              }}>
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: "flex", justifyContent: "flex-start" }}>
              <div style={{
                padding: "10px 16px",
                borderRadius: "18px 18px 18px 4px",
                backgroundColor: "#2e2e2e",
                color: "#888",
                fontSize: "14px"
              }}>
                <span>⏳ Réflexion en cours...</span>
              </div>
            </div>
          )}
          <div ref={bas} />
        </div>

        {/* Input */}
        <div style={{
          padding: "16px",
          borderTop: "1px solid #333",
          display: "flex",
          gap: "10px",
          alignItems: "center"
        }}>
          <input
            style={{
              flex: 1,
              backgroundColor: "#2e2e2e",
              border: "1px solid #444",
              borderRadius: "24px",
              padding: "10px 16px",
              color: "#ffffff",
              fontSize: "16px",
              outline: "none"
            }}
            placeholder="Posez votre question..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && envoyer()}
          />
          <button
            onClick={envoyer}
            disabled={loading}
            style={{
              backgroundColor: loading ? "#555" : "#e8650a",
              border: "none",
              borderRadius: "50%",
              width: "42px",
              height: "42px",
              cursor: loading ? "not-allowed" : "pointer",
              fontSize: "18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0
            }}
          >
            ➤
          </button>
        </div>

      </div>
    </div>
  );
}
