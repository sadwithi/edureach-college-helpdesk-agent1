export default function MessageBubble({ role, text, pending = false }) {
  return (
    <div className={`bubble ${role}${pending ? " pending" : ""}`} aria-live={role === "user" ? undefined : "polite"}>
      {pending ? "Looking that up…" : text}
    </div>
  );
}
