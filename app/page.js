"use client";

import { useState } from "react";
import {
  MessageCircle,
  Image,
  PenTool,
  Code,
  FileText,
  Languages,
  Mic,
  Menu,
  Plus,
  Sparkles,
  Send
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
  const [sidebar, setSidebar] = useState(true);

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
                onClick={() => setActiveTool(tool.name)}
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
            <span className="welcome-badge"><Sparkles size={14} /> YOUR AI WORKSPACE</span>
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
                  onClick={() => setActiveTool(tool.name)}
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
            <textarea
              placeholder={`Ask AIVORA AI anything...`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <div className="chat-footer">
              <span>AI-powered workspace</span>
              <button
                className="send-button"
                onClick={() => alert("AI connection will be added in a later step.")}
                disabled={!message.trim()}
              >
                <Send size={17} /> Send
              </button>
            </div>
          </div>

          <p className="footer-text">AIVORA AI © 2026 · Powered by intelligence</p>
        </div>
      </section>
    </main>
  );
}
