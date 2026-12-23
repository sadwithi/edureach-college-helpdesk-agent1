import { useEffect, useRef, useState } from "react";

export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState("");
  const [hint, setHint] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function submit(event) {
    event.preventDefault();
    if (disabled) return;
    if (!value.trim()) {
      setHint("Please type a question first.");
      return;
    }
    setHint("");
    onSend(value);
    setValue("");
  }

  return (
    <form className="chat-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="chat-message">Ask the help desk</label>
      <input
        id="chat-message"
        ref={inputRef}
        value={value}
        disabled={disabled}
        placeholder="Ask about courses, admissions, or placements"
        onChange={(event) => {
          setValue(event.target.value);
          if (hint) setHint("");
        }}
      />
      <button className="btn btn-primary" type="submit" disabled={disabled}>
        Send
      </button>
      {hint && <p className="chat-hint">{hint}</p>}
    </form>
  );
}
