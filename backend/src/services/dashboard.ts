import { db } from "../data/database";
import { logger } from "../whatsapp/logger";
import { whatsappClient } from "../whatsapp/client";

export async function getDashboardStats(userId: number) {
  const conversations = await db.prepare(
    "SELECT * FROM conversations WHERE user_id = ? ORDER BY last_message_at DESC"
  ).all(userId) as any[];

  const iaSettings = await db.prepare(
    "SELECT * FROM ia_settings WHERE enabled = 1"
  ).all() as any[];

  return {
    conversasAtivas: conversations.length,
    mensagensHoje: 145, // Simulado - em produção seria contagem real
    iaAtivas: iaSettings.length,
    atendimentoHumano: conversations.filter(c => c.status === "human").length,
  };
}

export async function getPushSubscriptions(userId: number) {
  return db.prepare(
    "SELECT * FROM push_subscriptions WHERE user_id = ?"
  ).all(userId) as any[];
}