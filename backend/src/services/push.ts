import { db } from "../data/database";
import { logger } from "../whatsapp/logger";

export interface PushSubscription {
  user_id: number;
  subscription_data: string;
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
}

export async function getPushSubscriptions(userId: number) {
  return db.prepare("SELECT * FROM push_subscriptions WHERE user_id = ?").all(userId) as PushSubscription[];
}

export async function createPushSubscription(userId: number, subscription: any) {
  db.prepare(
    "INSERT INTO push_subscriptions (user_id, subscription_data, endpoint, keys) VALUES (?, ?, ?, ?)"
  ).run(userId, JSON.stringify(subscription), subscription.endpoint, JSON.stringify(subscription.keys));
}

export async function removePushSubscription(userId: number, endpoint: string) {
  db.prepare("DELETE FROM push_subscriptions WHERE user_id = ? AND endpoint = ?").run(userId, endpoint);
}

export async function getAllSubscriptions() {
  return db.prepare("SELECT * FROM push_subscriptions").all() as any[];
}