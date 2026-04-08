import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="chat-container">
      <header className="chat-header">
        <h1>Nutri-Soins</h1>
      </header>
      <div className="chat-error">
        <div className="error-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <p>Page introuvable. Vérifiez le lien envoyé par votre coach.</p>
      </div>
    </div>
  );
}
