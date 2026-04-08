export default function ChatBubble({ role, content }) {
  const isAssistant = role === "assistant";

  return (
    <div className={`chat-bubble ${isAssistant ? "assistant" : "user"}`}>
      {isAssistant && (
        <div className="bubble-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
            <line x1="9" y1="9" x2="9.01" y2="9" />
            <line x1="15" y1="9" x2="15.01" y2="9" />
          </svg>
        </div>
      )}
      <div className="bubble-content">
        <p>{content}</p>
      </div>
    </div>
  );
}
