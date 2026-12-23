import { useCallback, useEffect, useRef, useState } from "react";
import ChatDrawer from "../chatbot/ChatDrawer";
import { askHelpDesk } from "../../services/api";

const GREETING = {
  id: "greeting",
  role: "assistant",
  text: "Hello. Ask me about courses, admissions, fees, or placements.",
};

export default function ChatSection({ open, onOpenChange, request }) {
  const [messages, setMessages] = useState([GREETING]);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [panel, setPanel] = useState("assistant");
  const lastRequest = useRef(null);
  const sending = useRef(false);

  const send = useCallback(async (text) => {
    const message = text.trim();
    if (!message || sending.current) return;

    sending.current = true;
    setPanel("assistant");
    setHistory((current) => [message, ...current.filter((item) => item !== message)].slice(0, 8));
    setMessages((current) => [...current, { id: crypto.randomUUID(), role: "user", text: message }]);
    setLoading(true);

    try {
      const reply = await askHelpDesk(message);
      setMessages((current) => [...current, { id: crypto.randomUUID(), role: "assistant", text: reply }]);
    } catch (error) {
      const textReply = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setMessages((current) => [...current, { id: crypto.randomUUID(), role: "error", text: textReply }]);
    } finally {
      sending.current = false;
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!request || request.id === lastRequest.current) return;
    lastRequest.current = request.id;
    send(request.text);
  }, [request, send]);

  function startNewChat() {
    setPanel("assistant");
    setMessages([{ ...GREETING, id: crypto.randomUUID() }]);
  }

  return (
    <>
      {!open && (
        <div className="chat-launcher">
          <div className="chat-tooltip">Ask me anything!</div>
          <button className="chat-fab" type="button" aria-label="Open help desk chat" onClick={() => onOpenChange(true)}>
            <span className="material-symbols-outlined filled">smart_toy</span>
          </button>
        </div>
      )}
      <ChatDrawer
        open={open}
        panel={panel}
        onPanelChange={setPanel}
        onClose={() => onOpenChange(false)}
        messages={messages}
        loading={loading}
        history={history}
        onSend={send}
        onNewChat={startNewChat}
      />
    </>
  );
}
