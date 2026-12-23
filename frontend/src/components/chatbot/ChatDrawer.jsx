import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";

const PANELS = [
  { id: "assistant", label: "Assistant", icon: "smart_toy" },
  { id: "links", label: "Quick Links", icon: "bolt" },
  { id: "history", label: "History", icon: "history" },
];

const QUICK_LINKS = [
  { label: "Course duration", question: "How long is the Computer Science course?" },
  { label: "Admission eligibility", question: "What is the admission eligibility?" },
  { label: "Fee structure", question: "What is the fee structure?" },
  { label: "Placement packages", question: "What is the average placement package?" },
];

const ASSISTANT_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCjJfvu5YTDQlRYzbl84g2aHv_BOE3EbdenvdAjk9TA4TuFJz2Y2-k0pZz4X1cifDq6yX9bznIVAou9kdwbp0gEdCGn-9s_ps2iuan4DieVh4Pabkd5LyqvFugMiZ3iZppJdPT-ihzUKrH3shRllLD5wzz2Hk4MahXBOWgBw9u6GTqCZ8qTD9rdX9xnylTuyuTQ6-IfaX8eeB1tvAI7Y-pwDUKQTPlUddG_9mCHp0dNtn_qODtYaAtyWbT9RbGlBqNBH-YSBopC1a8E";

export default function ChatDrawer({
  open,
  panel,
  onPanelChange,
  onClose,
  messages,
  loading,
  history,
  onSend,
  onNewChat,
}) {
  const threadRef = useRef(null);

  useEffect(() => {
    if (!threadRef.current) return;
    threadRef.current.scrollTop = threadRef.current.scrollHeight;
  }, [messages, loading, open, panel]);

  return (
    <>
      {open && <button className="drawer-backdrop" type="button" aria-label="Close help desk" onClick={onClose} />}
      <aside className={open ? "drawer open" : "drawer"} aria-hidden={!open} inert={!open ? true : undefined}>
        <div className="drawer-head">
          <img src={ASSISTANT_IMAGE} alt="" />
          <div>
            <h2>College Help Desk</h2>
            <p>Knowledgeable & Approachable</p>
          </div>
          <button className="icon-button" type="button" aria-label="Close chat" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <nav className="drawer-nav" aria-label="Help desk views">
          {PANELS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={panel === item.id ? "active" : ""}
              onClick={() => onPanelChange(item.id)}
            >
              <span className="material-symbols-outlined" aria-hidden="true">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="drawer-body">
          {panel === "assistant" && (
            <>
              <div className="thread" ref={threadRef}>
                {messages.map((message) => (
                  <MessageBubble key={message.id} role={message.role} text={message.text} />
                ))}
                {loading && <MessageBubble role="assistant" pending />}
              </div>
              {open && <ChatInput onSend={onSend} disabled={loading} />}
            </>
          )}

          {panel === "links" && (
            <div className="quick-links">
              {QUICK_LINKS.map((link) => (
                <button key={link.label} type="button" onClick={() => onSend(link.question)}>
                  {link.label}
                </button>
              ))}
            </div>
          )}

          {panel === "history" && (
            <div className="history-list">
              {history.length === 0 && <p>Questions you ask will show up here.</p>}
              {history.map((item) => (
                <button key={item} type="button" onClick={() => onSend(item)}>
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>

        <button className="btn btn-primary new-chat" type="button" onClick={onNewChat}>
          Start New Chat
        </button>
      </aside>
    </>
  );
}
