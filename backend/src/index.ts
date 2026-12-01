import express from "express";
import cors from "cors";
import http from "http";
import { Server as SocketIOServer } from "socket.io";
import dotenvFlow from "dotenv-flow";
import { logger } from "./whatsapp/logger";
import { whatsappClient } from "./whatsapp/client";
import routes from "./routes";
import path from "path";
import * as fs from "fs";

// Configuração inicial
dotenvFlow.config();

const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// Expor io globalmente para uso no WhatsApp client
(global as any).io = io;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Rotas da API
app.use("/api", routes);

// Webhook para Resend (email) - simples, sem verificação de assinatura por enquanto
app.post("/api/webhooks/resend", async (req, res) => {
  console.log("Webhook Resend recebido:", req.body);
  res.status(200).send("OK");
});

// Socket.io para comunicação em tempo real
io.on("connection", (socket) => {
  console.log("Cliente conectado:", socket.id);
  
  socket.on("disconnect", () => {
    console.log("Cliente desconectado:", socket.id);
  });
});

// Iniciar servidor
const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Frontend disponível em http://localhost:${PORT}`);
  console.log("Inicializando WhatsApp...");
  whatsappClient.start().catch(console.error);
});