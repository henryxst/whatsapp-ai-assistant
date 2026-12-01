import { db } from "../data/database";
import { logger } from "../whatsapp/logger";

export interface Conversation {
  id: number;
  user_id: number;
  contact_number: string;
  last_message?: string;
  last_message_at?: string;
  status: "active" | "human" | "ia_active" | "finalizada";
  created_at: string;
  updated_at: string;
}

export async function getConversations(userId: number): Promise<Conversation[]> {
  return db.prepare(
    "SELECT * FROM conversations WHERE user_id = ? ORDER BY last_message_at DESC"
  ).all(userId) as Conversation[];
}

export async function getConversation(id: number): Promise<Conversation | null> {
  return db.prepare("SELECT * FROM conversations WHERE id = ?").get(id) as Conversation;
}

export async function createConversation(userId: number, contactNumber: string): Promise<Conversation> {
  const result = db.prepare(
    "INSERT INTO conversations (user_id, contact_number, status) VALUES (?, ?, 'active')"
  ).run(userId, contactNumber);

  const newId = result.lastInsertRowid();
  return getConversation(Number(newId));
}

export async function updateConversationStatus(id: number, status: Conversation["status"]) {
  db.prepare(
    "UPDATE conversations SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
  ).run(status, id);
}

export async function deleteConversation(id: number) {
  db.prepare("DELETE FROM conversations WHERE id = ?").run(id);
}