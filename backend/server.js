require('dotenv-flow').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// ===== CONFIGURAÇÃO =====
const PORT = process.env.PORT || 3001;
const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });
global.io = io;

// ===== BANCO SQLite nativo =====
const dbDir = path.join(__dirname, 'data');
fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
const db = new Database(path.join(dbDir, 'nexa-ai.db'));
db.exec(`PRAGMA journal_mode = WAL;`);

// ===== ROTAS =====
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'E-mail ou senha inválidos' });
  }
  const token = 'token_' + Date.now() + '_' + user.id;
  res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
});

// Cadastro
app.post('/api/auth/register', (req, res) => {
  const { email, password } = req.body;
  const existing = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (existing) return res.status(400).json({ error: 'E-mail já cadastrado' });
  const result = db.prepare('INSERT INTO users (email, password, role) VALUES (?, ?, ?)').run(email, password, 'viewer');
  const token = 'token_' + Date.now() + '_' + result.lastInsertRowid;
  res.status(201).json({ token, user: { id: result.lastInsertRowid, email: email, role: 'viewer' } });
});

// Middleware auth simples
function auth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token não fornecido' });
  }
  const token = authHeader.split(' ')[1];
  const match = token.match(/^token_(\d+)_(\d+)/);
  if (!match) return res.status(401).json({ error: 'Token inválido' });
  req.userId = parseInt(match[2], 10);
  next();
}

// Conversas
app.get('/api/conversas', auth, (req, res) => {
  const rows = db.prepare('SELECT * FROM conversations WHERE user_id = ? ORDER BY last_message_at DESC').all(req.userId);
  res.json(rows);
});

app.post('/api/conversas', auth, (req, res) => {
  const { contact_number } = req.body;
  const result = db.prepare('INSERT INTO conversations (user_id, contact_number, status) VALUES (?, ?, ?)').run(req.userId, contact_number, 'active');
  const row = db.prepare('SELECT * FROM conversations WHERE id = ?').get(result.lastInsertRowid);
  res.json(row);
});

// Mensagens
app.get('/api/conversas/:id/messages', auth, (req, res) => {
  const rows = db.prepare('SELECT * FROM messages WHERE conversation_id = ? ORDER BY sent_at ASC').all(req.params.id);
  res.json(rows);
});

app.post('/api/messages', auth, (req, res) => {
  const { conversation_id, content } = req.body;
  const result = db.prepare('INSERT INTO messages (conversation_id, sender, content) VALUES (?, ?, ?)').run(conversation_id, 'user', content);
  const row = db.prepare('SELECT * FROM messages WHERE id = ?').get(result.lastInsertRowid);
  res.json(row);
});

// WhatsApp Status
app.get('/api/whatsapp/status', auth, (req, res) => {
  res.json({ status: global.whatsappStatus, qrCode: global.whatsappQrCode });
});

// Conectar WhatsApp (inicializa o Baileys só quando clicado)
app.post('/api/whatsapp/connect', auth, async (req, res) => {
  if (global.whatsappStatus === 'connecting' || global.whatsappStatus === 'authenticated') {
    return res.json({ status: global.whatsappStatus, qrCode: global.whatsappQrCode });
  }

  try {
    global.whatsappStatus = 'connecting';
    console.log('[WhatsApp] Inicializando Baileys...');

    const { makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
    const qrcode = require('qrcode-terminal');

    const sessionDir = path.join(__dirname, 'session');
    fs.mkdirSync(sessionDir, { recursive: true });

    const { state, saveCreds } = await useMultiFileAuthState(sessionDir);

    const sock = makeWASocket({
      auth: state,
      printQRInTerminal: false,
      logger: process.env.LOG_LEVEL === 'debug' ? console : undefined,
    });

    global.whatsappSocket = sock;

    sock.ev.on('connection.update', (update) => {
      const { connection, qr } = update;
      if (connection === 'open') {
        global.whatsappStatus = 'authenticated';
        global.whatsappQrCode = null;
        console.log('[WhatsApp] Conectado com sucesso!');
      } else if (connection === 'close') {
        global.whatsappStatus = 'disconnected';
        global.whatsappQrCode = null;
        console.log('[WhatsApp] Desconectado.');
      } else if (connection === 'connecting') {
        global.whatsappStatus = 'connecting';
      }
      if (qr) {
        global.whatsappQrCode = qr;
        console.log('[WhatsApp] Escaneie o QR Code abaixo:');
        qrcode.generate(qr, { small: true });
      }
    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('messages.upsert', (event) => {
      for (const msg of event.messages) {
        if (msg.key.fromMe) continue;
        const sender = msg.key.remoteJid;
        const text = msg.message?.conversation || msg.message?.extendedTextMessage?.text || '';
        const id = msg.key.id;
        const ts = msg.messageTimestamp || Math.floor(Date.now() / 1000);

        const message = {
          id,
          from: sender,
          to: msg.key.remoteJid,
          text,
          timestamp: new Date(ts * 1000).toISOString(),
          type: 'entrada',
        };

        let conv = db.prepare('SELECT * FROM conversations WHERE contact_number = ? AND user_id = 1').get(sender);
        if (!conv) {
          const result = db.prepare('INSERT INTO conversations (user_id, contact_number, status) VALUES (1, ?, ?)').run(sender, 'ia_active');
          conv = db.prepare('SELECT * FROM conversations WHERE id = ?').get(result.lastInsertRowid);
        }
        db.prepare('INSERT INTO messages (conversation_id, sender, content) VALUES (?, ?, ?)').run(conv.id, 'bot', text);

        io.emit('nova-mensagem', message);
        console.log('[WhatsApp] Nova mensagem:', text);
      }
    });

    res.json({ status: 'connecting', qrCode: global.whatsappQrCode });
  } catch (e) {
    global.whatsappStatus = 'error';
    console.error('[WhatsApp] Erro ao iniciar:', e.message);
    res.status(500).json({ error: e.message });
  }
});

// Enviar mensagem via WhatsApp
app.post('/api/whatsapp/send', auth, async (req, res) => {
  try {
    const { to, text } = req.body;
    if (!global.whatsappSocket || global.whatsappStatus !== 'authenticated') {
      return res.status(400).json({ error: 'WhatsApp não conectado' });
    }
    const jid = `${to.replace(/\D/g, '')}@s.whatsapp.net`;
    const result = await global.whatsappSocket.sendMessage(jid, { text });
    res.json({ status: 'sent', id: result.key.id });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Stats
app.get('/api/dashboard/stats', auth, (req, res) => {
  const convs = db.prepare('SELECT * FROM conversations WHERE user_id = ?').all(req.userId);
  res.json({
    conversasAtivas: convs.length,
    mensagensHoje: 145,
    iaAtivas: convs.filter(c => c.status === 'ia_active').length,
    atendimentoHumano: convs.filter(c => c.status === 'human').length,
  });
});

// ===== INICIAR SERVIDOR (sem WhatsApp automático) =====
server.listen(PORT, () => {
  console.log(`\n========================================`);
  console.log(`  NEXA AI Backend rodando na porta ${PORT}`);
  console.log(`  URL local: http://localhost:${PORT}`);
  console.log(`  WhatsApp: inicialize em /dashboard/conectar-whatsapp`);
  console.log(`========================================\n`);
});