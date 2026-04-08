const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "https://icdlzdemjtsoryvkrrez.supabase.co";

export async function sendMessage(sessionToken, message) {
  const res = await fetch(`${SUPABASE_URL}/functions/v1/coach-chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      session_token: sessionToken,
      message,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Erreur réseau" }));
    throw new Error(err.error || `Erreur ${res.status}`);
  }

  return res.json();
}

export async function initSession(sessionToken) {
  return sendMessage(sessionToken, null);
}
