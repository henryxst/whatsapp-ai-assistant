import { db } from "../data/database";
import { logger } from "../whatsapp/logger";

export async function login(email: string, password: string) {
  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (!user || !user.password_hash) {
    throw new Error("Usuário não encontrado");
  }

  // In real app, compare password hash
  if (user.email === email) {
    // Simplified for demo
    return { 
      token: `token_${Date.now()}_${user.id}`, 
      user: { id: user.id, email: user.email, role: user.role } 
    };
  }

  throw new Error("Credenciais inválidas");
}

export async function register(email: string, password: string) {
  const existingUser = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (existingUser) {
    throw new Error("E-mail já cadastrado");
  }

  const passwordHash = Buffer.from(password).toString('base64');
  db.prepare("INSERT INTO users (email, password_hash) VALUES (?, ?)").run(email, passwordHash);
  
  return { 
    token: `token_${Date.now()}_${user.id}`, 
    user: { id: db.lastInsertRowid(), email: email, role: "viewer" } 
  };
}

export async function authenticate(token: string) {
  // Simplified validation
  const isValid = token?.startsWith("token_") && token.length > 10;
  if (!isValid) {
    throw new Error("Token inválido");
  }

  // Parse user ID from token
  const match = token.match(/^token_(\d+)/);
  if (!match) throw new Error("Token malformado");
  
  const userId = parseInt(match[1], 10);
  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(userId);
  
  if (!user) throw new Error("Usuário não encontrado");
  
  return { 
    token, 
    user: { id: user.id, email: user.email, role: user.role } 
  };
}