const API_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001").replace(/\/$/, "");

export async function apiRequest(endpoint: string, options: any = {}) {
  const token = typeof localStorage !== "undefined" ? localStorage.getItem("token") : null;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...options.headers,
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  // Garante que o endpoint comece com / e se for preciso, adiciona /api
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const fullUrl = `${API_URL}${cleanEndpoint}`;
  
  console.log(`[API] Chamando: ${fullUrl}`);
  
  const res = await fetch(fullUrl, { ...options, headers });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.error || `Erro ${res.status}`);
  }
  return res.json();
}

export async function login(email: string, password: string) {
  return apiRequest("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
}

// Cadastro removido - apenas admin

export async function getConversas() {
  return apiRequest("/api/conversas");
}

export async function createConversa(contact_number: string) {
  return apiRequest("/api/conversas", { method: "POST", body: JSON.stringify({ contact_number }) });
}

export async function getMessages(conversationId: number) {
  return apiRequest(`/api/conversas/${conversationId}/messages`);
}

export async function sendMessage(conversation_id: number, content: string) {
  return apiRequest("/api/messages", { method: "POST", body: JSON.stringify({ conversation_id, content }) });
}

export async function getWhatsappStatus() {
  return apiRequest("/api/whatsapp/status");
}

export async function connectWhatsapp() {
  return apiRequest("/api/whatsapp/connect", { method: "POST" });
}

export async function sendWhatsappMessage(to: string, text: string, conversation_id?: number) {
  return apiRequest("/api/whatsapp/send", { 
    method: "POST", 
    body: JSON.stringify({ to, text, conversation_id }) 
  });
}

export async function getStats() {
  return apiRequest("/api/dashboard/stats");
}

export async function getIaSettings() {
  return apiRequest("/api/ia/settings");
}

export async function saveIaSettings(settings: any) {
  return apiRequest("/api/ia/settings", { method: "POST", body: JSON.stringify(settings) });
}