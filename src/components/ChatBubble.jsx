export default function ChatBubble({ role, content }) {
  const isAssistant = role === "assistant";

  return (
    <div className={`chat-bubble ${isAssistant ? "assistant" : "user"}`}>
      {isAssistant && (
        <div className="bubble-avatar">
          <img src="/logo.svg" alt="Nutri-Soins" />
        </div>
      )}
      <div className="bubble-content">
        <p>{content}</p>
      </div>
    </div>
  );
}
