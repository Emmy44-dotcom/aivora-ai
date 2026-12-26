
"use client";

import { useState } from "react";
import {
  MessageCircle, Image, PenTool, Code, FileText,
  Languages, Mic, Menu, Plus, Sparkles, Send
} from "lucide-react";

const tools = [
  { name: "AI Chat", description: "Chat with your AI assistant", icon: MessageCircle },
  { name: "Image Generator", description: "Create images from text", icon: Image },
  { name: "AI Writer", description: "Write anything effortlessly", icon: PenTool },
  { name: "Coding Assistant", description: "Generate and explain code", icon: Code },
  { name: "Document AI", description: "Summarize your documents", icon: FileText },
  { name: "Translator", description: "Translate different languages", icon: Languages },
  { name: "AI Voice", description: "Turn text into speech", icon: Mic }
];

export default function Home() {
  const [activeTool, setActiveTool] = useState("AI Chat");
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
const [chatHistory, setChatHistory] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebar, setSidebar] = useState(true);

  async function sendMessage() {
    if (!message.trim() || loading) return;

    const userMessage = message.trim();
    setMessage("");
    setReply("");
    setError("");
    setLoading(true);
    setChatHistory((prev) => [
  ...prev,
  { role: "user", content: userMessage }
]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
       body: JSON.stringify({
  message: userMessage,
  tool: activeTool
})
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI request failed.");
      }

      const aiReply = data.reply || "No response received.";

setReply(aiReply);

setChatHistory((prev) => [
  ...prev,
  { role: "assistant", content: aiReply }
]);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <aside className={sidebar ? "sidebar" : "sidebar hidden"}>
        <div className="logo">
          <span className="logo-icon"><Sparkles /></span>
          <span>AIVORA <b>AI</b></span>
        </div>

        <button className="new-chat" onClick={() => {
          setActiveTool("AI Chat");
          setMessage("");
  setChatHistory([]);
setReply("");
setError("");
          setReply("");
          setError("");
        }}>
          <Plus size={18} /> New Chat
        </button>

        <p className="menu-label">AI TOOLS</p>

        <nav>
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.name}
                className={activeTool === tool.name ? "nav-item active" : "nav-item"}
                onClick={() => {
                  setActiveTool(tool.name);
                  setReply("");
                  setError("");
                }}
              >
                <Icon size={19} />
                {tool.name}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">A</div>
            <div>
              <strong>AIVORA User</strong>
              <small>Free Plan</small>
            </div>
          </div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button className="menu-button" onClick={() => setSidebar(!sidebar)}>
            <Menu />
          </button>
          <span className="mobile-logo">AIVORA AI</span>
          <button className="upgrade">Upgrade Plan ✨</button>
        </header>

        <div className="content">
          <div className="welcome">
            <span className="welcome-badge">
              <Sparkles size={14} /> YOUR AI WORKSPACE
            </span>
            <h1>Welcome to <span>AIVORA AI</span></h1>
            <p>One platform. Infinite intelligence. What would you like to create today?</p>
          </div>

          <div className="tool-grid">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  className="tool-card"
                  key={tool.name}
                  onClick={() => {
                    setActiveTool(tool.name);
                    setReply("");
                    setError("");
                  }}
                >
                  <div className="tool-icon"><Icon size={23} /></div>
                  <strong>{tool.name}</strong>
                  <p>{tool.description}</p>
                  <span className="card-arrow">↗</span>
                </button>
              );
            })}
          </div>

          <div className="chat-box">
            <div className="chat-heading">
              <Sparkles size={18} />
              <strong>{activeTool}</strong>
            </div>

         {chatHistory.map((chat, index) => (
  <div
    key={index}
    className={chat.role === "user" ? "user-message" : "ai-reply"}
  >
    <strong>
      {chat.role === "user" ? "You" : "AIVORA AI"}
    </strong>
    <p>{chat.content}</p>
  </div>
))}

            {error && <p className="error-message">{error}</p>}

            {loading && <p className="loading-message">AIVORA is thinking...</p>}

            <textarea
              placeholder={`Ask ${activeTool} anything...`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
            />

            <div className="chat-footer">
              <span>AI-powered workspace</span>
              <button
                className="send-button"
                onClick={sendMessage}
                disabled={!message.trim() || loading}
              >
                <Send size={17} />
                {loading ? "Thinking..." : "Send"}
              </button>
            </div>
          </div>

          <p className="footer-text">
            AIVORA AI © 2026 · Powered by intelligence
          </p>
        </div>
      </section>
    </main>
  );
}
