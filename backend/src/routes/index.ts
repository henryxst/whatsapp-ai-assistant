import express from "express";
import { Router } from "express";
import { login, register, authenticate } from "../services/auth";
import {
  getConversations,
  getConversation,
  createConversation,
  updateConversationStatus,
} from "../services/conversations";
import { getMessages, createMessage, markMessagesRead } from "../services/messages";
import { logger } from "../whatsapp/logger";
import { whatsappClient } from "../whatsapp/client";

const router = Router();

// Middleware de autenticação simplificado
function authMiddleware(req: any, res: any, next: any) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token não fornecido" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const user = authenticate(token);
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: "Token inválido" });
  }
}

// Auth
router.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await login(email, password);
    res.json(result);
  } catch (error: any) {
    res.status(401).json({ error: error.message });
  }
});

router.post("/auth/register", async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await register(email, password);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/auth/me", authMiddleware, (req: any, res) => {
  res.json({ user: req.user.user, token: req.user.token });
});

// Conversas
router.get("/conversas", authMiddleware, async (req: any, res) => {
  try {
    const conversations = await getConversations(req.user.user.id);
    res.json(conversations);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/conversas/:id", authMiddleware, async (req, res) => {
  try {
    const conversation = await getConversation(parseInt(req.params.id));
    if (!conversation) {
      return res.status(404).json({ error: "Conversa não encontrada" });
    }
    res.json(conversation);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/conversas", authMiddleware, async (req: any, res) => {
  try {
    const { contact_number } = req.body;
    const conversation = await createConversation(req.user.user.id, contact_number);
    res.status(201).json(conversation);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Mensagens
router.get("/conversas/:id/messages", authMiddleware, async (req, res) => {
  try {
    const messages = await getMessages(parseInt(req.params.id));
    res.json(messages);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/messages", authMiddleware, async (req, res) => {
  try {
    const { conversation_id, content } = req.body;
    
    // Salva mensagem do usuário
    const message = await createMessage(conversation_id, "user", content);
    
    // Marca como lida
    await markMessagesRead(conversation_id);
    
    res.status(201).json(message);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// WhatsApp Status
router.get("/whatsapp/status", authMiddleware, (req, res) => {
  res.json({
    status: whatsappClient.getStatus(),
    qrCode: whatsappClient.getQrCode(),
  });
});

router.post("/whatsapp/connect", authMiddleware, async (req, res) => {
  try {
    await whatsappClient.start();
    res.json({ status: "connecting" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Stats
router.get("/dashboard/stats", authMiddleware, async (req: any, res) => {
  try {
    const conversations = await getConversations(req.user.user.id);
    const stats = {
      conversasAtivas: conversations.length,
      mensagensHoje: 145, // Simulado
      iaAtivas: conversations.filter(c => c.status === "ia_active").length,
      atendimentoHumano: conversations.filter(c => c.status === "human").length,
    };
    res.json(stats);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;