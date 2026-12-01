import { makeWASocket, useMultiFileAuthState } from "@whiskeysockets/baileys";
import * as fs from "fs";
import * as path from "path";
import { logger } from "./logger";

const SESSION_DIR = path.join(process.cwd(), "session");

export class WhatsAppClient {
  private socket: any = null;
  private qrCode: string | null = null;
  private status: "disconnected" | "connecting" | "authenticated" | "error" = "disconnected";
  private reconnectTimer: NodeJS.Timeout | null = null;

  async start() {
    if (this.socket) return this.socket;

    this.status = "connecting";
    
    try {
      const { state, saveCreds } = await useMultiFileAuthState(SESSION_DIR);
      
      this.socket = makeWASocket({
        auth: state,
        printQRInTerminal: false,
        logger: process.env.LOG_LEVEL === "debug" ? console : undefined,
      });

      this.socket.ev.on("connection.update", (update: any) => {
        const { connection, qr } = update;

        if (connection === "open") {
          this.status = "authenticated";
          this.qrCode = null;
          logger.info("WhatsApp autenticado com sucesso");
        } else if (connection === "close") {
          this.status = "disconnected";
          this.qrCode = null;
          logger.warn("WhatsApp desconectado. Reconectando...");
          this.scheduleReconnect();
        } else if (connection === "connecting") {
          this.status = "connecting";
        }

        if (qr) {
          this.qrCode = qr;
          logger.info("QR Code gerado para escaneamento");
        }
      });

      this.socket.ev.on("creds.update", saveCreds);

      // Evento de mensagem recebida
      this.socket.ev.on("messages.upsert", (event: any) => {
        const messages = event.messages;
        for (const msg of messages) {
          if (msg.key.fromMe) continue; // Ignorar próprias mensagens
          
          const sender = msg.key.remoteJid;
          const messageText = msg.message?.conversation || msg.message?.extendedTextMessage?.text || "";
          const messageId = msg.key.id;
          const timestamp = msg.messageTimestamp || Math.floor(Date.now() / 1000);

          logger.info(`Mensagem recebida de ${sender}: ${messageText}`);

          // Emitir via Socket.io para o frontend
          this.emitMessage({
            id: messageId,
            from: sender,
            to: msg.key.remoteJid,
            text: messageText,
            timestamp: new Date(timestamp * 1000).toISOString(),
            type: "entrada",
          });
        }
      });

      this.socket.ev.on("creds.update", saveCreds);

      return this.socket;
    } catch (error) {
      this.status = "error";
      logger.error("Erro ao iniciar WhatsApp:", error);
      throw error;
    }
  }

  async disconnect() {
    if (this.socket) {
      await this.socket.end();
      this.socket = null;
      this.status = "disconnected";
    }
  }

  async sendMessage(to: string, text: string) {
    if (!this.socket) throw new Error("WhatsApp não conectado");
    
    const jid = `${to.split("+")[0].replace(/\D/g, "")}@s.whatsapp.net`;
    const result = await this.socket.sendMessage(jid, { text });
    
    this.emitMessage({
      id: result.key.id,
      from: this.socket.user?.id || "system",
      to: jid,
      text,
      timestamp: new Date().toISOString(),
      type: "saida",
    });
    
    return result;
  }

  async markAsRead(messageId: string, chatId: string) {
    if (!this.socket) return;
    await this.socket.readMessages([{ id: messageId, remoteJid: chatId }]);
  }

  getQrCode(): string | null {
    return this.qrCode;
  }

  getStatus() {
    return this.status;
  }

  private scheduleReconnect() {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    this.reconnectTimer = setTimeout(() => {
      logger.info("Tentando reconectar...");
      this.start().catch(() => this.scheduleReconnect());
    }, 10000);
  }

  private emitMessage(message: any) {
    // Emitir via Socket.io para o frontend
    const io = (global as any).io;
    if (io) {
      io.emit("nova-mensagem", message);
    }
  }
}

export const whatsappClient = new WhatsAppClient();