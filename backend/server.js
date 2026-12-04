require('dotenv-flow').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const fs = require('fs');

// ===== CONFIGURAÇÃO =====
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'nexa-ai-secret-key-change-in-production';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error('❌ ADMIN_EMAIL e ADMIN_PASSWORD são obrigatórios!');
  process.exit(1);
}

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });
global.io = io;

// ===== BANCO PostgreSQL (Neon) =====
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes('localhost') ? false : { rejectUnauthorized: false },
});

// Testar conexão
pool.on('error', (err) => {
  console.error('❌ Erro no PostgreSQL:', err.message);
});

async function query(text, params) {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  if (duration > 500) console.log('⚠️ Query lenta:', { text, duration });
  return res;
}

// ===== CRIAR ADMIN AUTOMATICAMENTE =====
async function ensureAdmin() {
  try {
    const result = await query('SELECT * FROM users WHERE email = $1', [ADMIN_EMAIL]);
    if (result.rows.length === 0) {
      const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);
      await query(
        'INSERT INTO users (email, password, role) VALUES ($1, $2, $3)',
        [ADMIN_EMAIL, hashedPassword, 'admin']
      );
      console.log('✅ Usuário administrador criado:', ADMIN_EMAIL);
    } else {
      console.log('ℹ️ Usuário administrador já existe:', ADMIN_EMAIL);
    }
  } catch (err) {
    console.error('❌ Erro ao criar admin:', err.message);
    process.exit(1);
  }
}

// Rota de Reset Administrativo
app.post('/api/whatsapp/reset', auth, async (req, res) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Acesso negado. Apenas admin.' });
  }

  try {
    console.log('[WhatsApp] Reset solicitado pelo admin:', req.userEmail);

    // 1. Encerrar conexão atual se existir
    if (global.whatsappSocket) {
      try {
        await global.whatsappSocket.end(undefined);
      } catch (e) {
        console.error('[WhatsApp] Erro ao encerrar socket:', e);
      }
      global.whatsappSocket = null;
    }

    // 2. Resetar estados
    global.whatsappStatus = 'disconnected';
    global.whatsappQrCode = null;

    // 3. Limpar diretório de sessão
    const sessionDir = process.env.WHATSAPP_SESSION_DIR || path.join(__dirname, 'session');
    if (fs.existsSync(sessionDir)) {
      fs.rmSync(sessionDir, { recursive: true, force: true });
      fs.mkdirSync(sessionDir, { recursive: true });
      console.log('[WhatsApp] Diretório de sessão limpo com sucesso.');
    }

    res.json({ message: 'Sessão resetada com sucesso. Você pode iniciar uma nova conexão.' });
  } catch (err) {
    console.error('[WhatsApp] Erro ao resetar sessão:', err);
    res.status(500).json({ error: 'Erro ao resetar sessão' });
  }
});

// ===== ROTAS =====
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({ error: 'E-mail ou senha inválidos' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'E-mail ou senha inválidos' });
    }

    const token = jwt.sign({ userId: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
  } catch (err) {
    console.error('Erro no login:', err);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Cadastro DESATIVADO - apenas admin
app.post('/api/auth/register', (req, res) => {
  res.status(403).json({ error: 'Cadastro desativado. Apenas o administrador pode ter acesso.' });
});

// Middleware auth com JWT
function auth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token não fornecido' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    req.userEmail = decoded.email;
    req.userRole = decoded.role;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token inválido ou expirado' });
  }
}

// Conversas
app.get('/api/conversas', auth, async (req, res) => {
  try {
    const result = await query(
      'SELECT * FROM conversations WHERE user_id = $1 ORDER BY last_message_at DESC NULLS LAST',
      [req.userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Erro ao buscar conversas:', err);
    res.status(500).json({ error: 'Erro ao buscar conversas' });
  }
});

app.post('/api/conversas', auth, async (req, res) => {
  try {
    const { contact_number } = req.body;
    const result = await query(
      'INSERT INTO conversations (user_id, contact_number, status) VALUES ($1, $2, $3) RETURNING *',
      [req.userId, contact_number, 'active']
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erro ao criar conversa:', err);
    res.status(500).json({ error: 'Erro ao criar conversa' });
  }
});

// Mensagens
app.get('/api/conversas/:id/messages', auth, async (req, res) => {
  try {
    const result = await query(
      'SELECT * FROM messages WHERE conversation_id = $1 ORDER BY sent_at ASC',
      [req.params.id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Erro ao buscar mensagens:', err);
    res.status(500).json({ error: 'Erro ao buscar mensagens' });
  }
});

app.post('/api/messages', auth, async (req, res) => {
  try {
    const { conversation_id, content } = req.body;
    const result = await query(
      'INSERT INTO messages (conversation_id, sender, content) VALUES ($1, $2, $3) RETURNING *',
      [conversation_id, 'user', content]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Erro ao enviar mensagem:', err);
    res.status(500).json({ error: 'Erro ao enviar mensagem' });
  }
});

// WhatsApp Status
app.get('/api/whatsapp/status', auth, (req, res) => {
  res.json({ status: global.whatsappStatus || 'disconnected', qrCode: global.whatsappQrCode || null });
});

// Conectar WhatsApp
app.post('/api/whatsapp/connect', auth, async (req, res) => {
  if (global.whatsappStatus === 'connecting' || global.whatsappStatus === 'authenticated') {
    return res.json({ status: global.whatsappStatus, qrCode: global.whatsappQrCode });
  }

  try {
    global.whatsappStatus = 'connecting';
    console.log('[WhatsApp] Inicializando Baileys...');

    const { makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
    const qrcode = require('qrcode-terminal');

    const sessionDir = process.env.WHATSAPP_SESSION_DIR || path.join(__dirname, 'session');
    
    // Log detalhado de inicialização
    console.log('[WhatsApp] Iniciando em:', sessionDir);
    if (!fs.existsSync(sessionDir)) fs.mkdirSync(sessionDir, { recursive: true });

    const pino = require('pino');
    const logger = pino({ level: 'debug' });

    const { state, saveCreds } = await useMultiFileAuthState(sessionDir);

    const pino = require('pino');
    const logger = pino({ level: process.env.LOG_LEVEL || 'info' });

    const sock = makeWASocket({
      auth: state,
      printQRInTerminal: false,
      logger: logger,
    });

    global.whatsappSocket = sock;

    sock.ev.on('connection.update', (update) => {
      console.log('[WhatsApp] Update de conexão recebido:', JSON.stringify(update));
      const { connection, lastDisconnect, qr } = update;
      if (connection === 'open') {
        global.whatsappStatus = 'authenticated';
        global.whatsappQrCode = null;
        console.log('[WhatsApp] Conectado com sucesso!');
        io.emit('whatsapp-status', { status: 'authenticated' });
      } else if (connection === 'close') {
        const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
        global.whatsappStatus = shouldReconnect ? 'connecting' : 'disconnected';
        global.whatsappQrCode = null;
        console.log('[WhatsApp] Desconectado.', shouldReconnect ? 'Reconectando...' : 'Logout.');
        io.emit('whatsapp-status', { status: global.whatsappStatus });
      } else if (connection === 'connecting') {
        global.whatsappStatus = 'connecting';
        io.emit('whatsapp-status', { status: 'connecting' });
      }
      if (qr) {
        global.whatsappQrCode = qr;
        console.log('[WhatsApp] Escaneie o QR Code:');
        qrcode.generate(qr, { small: true });
        io.emit('whatsapp-qr', { qr });
      }
    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('messages.upsert', async (event) => {
      for (const msg of event.messages) {
        if (msg.key.fromMe) continue;
        const sender = msg.key.remoteJid;
        const text = msg.message?.conversation || msg.message?.extendedTextMessage?.text || '';
        const id = msg.key.id;
        const ts = msg.messageTimestamp || Math.floor(Date.now() / 1000);

        try {
          let convResult = await query(
            'SELECT * FROM conversations WHERE contact_number = $1 AND user_id = $2',
            [sender, req.userId]
          );

          let conv;
          if (convResult.rows.length === 0) {
            const insertResult = await query(
              'INSERT INTO conversations (user_id, contact_number, status) VALUES ($1, $2, $3) RETURNING *',
              [req.userId, sender, 'ia_active']
            );
            conv = insertResult.rows[0];
          } else {
            conv = convResult.rows[0];
          }

          await query(
            'INSERT INTO messages (conversation_id, sender, content) VALUES ($1, $2, $3)',
            [conv.id, 'bot', text]
          );

          const message = {
            id,
            from: sender,
            to: sender,
            text,
            timestamp: new Date(ts * 1000).toISOString(),
            type: 'entrada',
          };

          io.emit('nova-mensagem', message);
          console.log('[WhatsApp] Nova mensagem:', text);
        } catch (err) {
          console.error('[WhatsApp] Erro ao processar mensagem:', err.message);
        }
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

    // Salvar mensagem enviada
    if (req.body.conversation_id) {
      await query(
        'INSERT INTO messages (conversation_id, sender, content) VALUES ($1, $2, $3)',
        [req.body.conversation_id, 'user', text]
      );
    }

    res.json({ status: 'sent', id: result.key.id });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// IA - Configurações
app.get('/api/ia/settings', auth, async (req, res) => {
  try {
    const result = await query('SELECT * FROM ia_settings LIMIT 1');
    res.json(result.rows[0] || { model_name: 'llama-3.3-70b-versatile', temperature: 0.7, max_tokens: 1000, enabled: true });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar configurações' });
  }
});

app.post('/api/ia/settings', auth, async (req, res) => {
  try {
    const { model_name, api_key, prompt_template, temperature, max_tokens, enabled } = req.body;
    const result = await query(
      `INSERT INTO ia_settings (model_name, api_key, prompt_template, temperature, max_tokens, enabled)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT DO NOTHING
       RETURNING *`,
      [model_name, api_key, prompt_template, temperature, max_tokens, enabled ? 1 : 0]
    );

    if (result.rows.length === 0) {
      const updateResult = await query(
        `UPDATE ia_settings SET model_name=$1, api_key=$2, prompt_template=$3, temperature=$4, max_tokens=$5, enabled=$6, updated_at=CURRENT_TIMESTAMP RETURNING *`,
        [model_name, api_key, prompt_template, temperature, max_tokens, enabled ? 1 : 0]
      );
      res.json(updateResult.rows[0]);
    } else {
      res.json(result.rows[0]);
    }
  } catch (err) {
    res.status(500).json({ error: 'Erro ao salvar configurações' });
  }
});

// Dashboard Stats
app.get('/api/dashboard/stats', auth, async (req, res) => {
  try {
    const convsResult = await query('SELECT * FROM conversations WHERE user_id = $1', [req.userId]);
    const convs = convsResult.rows;

    const today = new Date().toISOString().split('T')[0];
    const msgsResult = await query(
      `SELECT COUNT(*) as count FROM messages
       JOIN conversations ON messages.conversation_id = conversations.id
       WHERE conversations.user_id = $1 AND DATE(messages.sent_at) = $2`,
      [req.userId, today]
    );

    res.json({
      conversasAtivas: convs.length,
      mensagensHoje: parseInt(msgsResult.rows[0].count),
      iaAtivas: convs.filter(c => c.status === 'ia_active').length,
      atendimentoHumano: convs.filter(c => c.status === 'human').length,
    });
  } catch (err) {
    console.error('Erro no dashboard:', err);
    res.status(500).json({ error: 'Erro ao buscar estatísticas' });
  }
});

// Socket.IO com autenticação
io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) {
    return next(new Error('Token não fornecido'));
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    socket.userId = decoded.userId;
    next();
  } catch (err) {
    next(new Error('Token inválido'));
  }
});

io.on('connection', (socket) => {
  console.log('Cliente conectado:', socket.id, 'User:', socket.userId);

  // Entrar na sala do usuário (privado)
  socket.join(`user-${socket.userId}`);

  socket.on('disconnect', () => {
    console.log('Cliente desconectado:', socket.id);
  });
});

// ===== INICIAR SERVIDOR =====
async function start() {
  try {
    // Testar conexão com banco
    await pool.query('SELECT NOW()');
    console.log('✅ Conectado ao PostgreSQL');

    // Criar admin se não existir
    await ensureAdmin();

    server.listen(PORT, () => {
      console.log(`\n========================================`);
      console.log(`  NEXA AI Backend rodando na porta ${PORT}`);
      console.log(`  Admin: ${ADMIN_EMAIL}`);
      console.log(`  WhatsApp: inicialize em /dashboard/conectar-whatsapp`);
      console.log(`========================================\n`);
    });
  } catch (err) {
    console.error('❌ Erro ao iniciar:', err.message);
    process.exit(1);
  }
}

start();