import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import ChatBubble from "../components/ChatBubble";
import TypingIndicator from "../components/TypingIndicator";
import { sendMessage, initSession } from "../lib/api";

function ChatHeader() {
  return (
    <header className="chat-header">
      <img src="/logo.svg" alt="Nutri-Soins logo" className="chat-header-logo" />
      <div className="chat-header-text">
        <span className="chat-header-name">NUTRI<em>SOINS</em></span>
        <span className="chat-header-tagline">Votre espace confidentiel</span>
      </div>
    </header>
  );
}

export default function Chat() {
  const { token } = useParams();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState(null);
  const [initialized, setInitialized] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Initialize session — get welcome message
  useEffect(() => {
    if (!token || initialized) return;

    async function init() {
      setLoading(true);
      setInitialized(true);
      try {
        const data = await initSession(token);
        setMessages([{ role: "assistant", content: data.reply }]);
      } catch (err) {
        if (err.message.includes("expired")) {
          setError("Ce lien a expiré. Contactez votre coach pour en recevoir un nouveau.");
        } else if (err.message.includes("completed")) {
          setError("Cette conversation est déjà terminée. Votre coach a reçu vos informations.");
          setComplete(true);
        } else if (err.message.includes("not found")) {
          setError("Lien invalide. Vérifiez le lien envoyé par votre coach.");
        } else {
          setError("Une erreur est survenue. Réessayez dans quelques instants.");
        }
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [token, initialized]);

  async function handleSend(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading || complete) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setLoading(true);
    setError(null);

    try {
      const data = await sendMessage(token, text);
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
      if (data.complete) {
        setComplete(true);
      }
    } catch (err) {
      setError("Erreur de communication. Réessayez.");
      // Remove optimistic user message on error
      setMessages((prev) => prev.slice(0, -1));
      setInput(text);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  // Error state (expired, not found, etc.)
  if (error && messages.length === 0) {
    return (
      <div className="chat-container">
        <ChatHeader />
        <div className="chat-error">
          <div className="error-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-container">
      <ChatHeader />

      <div className="chat-messages">
        {messages.map((msg, i) => (
          <ChatBubble key={i} role={msg.role} content={msg.content} />
        ))}
        {loading && <TypingIndicator />}
        {complete && (
          <div className="chat-complete">
            <p>Merci pour cet échange ! Votre coach va recevoir toutes ces informations et vous contactera prochainement.</p>
          </div>
        )}
        {error && messages.length > 0 && (
          <div className="chat-inline-error">{error}</div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {!complete && (
        <form className="chat-input" onSubmit={handleSend}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Écrivez votre réponse…"
            disabled={loading}
            autoFocus
          />
          <button type="submit" disabled={loading || !input.trim()} aria-label="Envoyer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>
      )}
    </div>
  );
}
