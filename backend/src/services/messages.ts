import { db } from "../data/database";

export interface Message {
  id: number;
  conversation_id: number;
  sender: "user" | "bot";
  content: string;
  type: "text" | "image" | "document";
  sent_at: string;
  read_at?: string;
}

export async function getMessages(conversationId: number): Promise<Message[]> {
  return db.prepare(
    "SELECT * FROM messages WHERE conversation_id = ? ORDER BY sent_at ASC"
  ).all(conversationId) as Message[];
}

export async function createMessage(conversationId: number, sender: Message["sender"], content: string, type?: Message["type"]) {
  const result = db.prepare(
    "INSERT INTO messages (conversation_id, sender, content, type) VALUES (?, ?, ?, ?)"
  ).run(conversationId, sender, content, type || "text");

  const newId = result.lastInsertRowid();
  return db.prepare("SELECT * FROM messages WHERE id = ?").get(Number(newId)) as Message;
}

export async function markMessagesRead(conversationId: number) {
  db.prepare(
    "UPDATE messages SET read_at = CURRENT_TIMESTAMP WHERE conversation_id = ? AND read_at IS NULL"
  ).run(conversationId);
}