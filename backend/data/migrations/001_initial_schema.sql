-- Migração 1: Criação da tabela de usuários
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'viewer',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Migração 2: Tabela de conversas
CREATE TABLE IF NOT EXISTS conversations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  contact_number TEXT NOT NULL,
  last_message TEXT,
  last_message_at DATETIME,
  status TEXT NOT NULL DEFAULT 'active',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

-- Migração 3: Tabela de mensagens
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  conversation_id INTEGER NOT NULL,
  sender TEXT NOT NULL, -- 'user' ou 'bot'
  content TEXT NOT NULL,
  type TEXT NOT NULL, -- 'text', 'image', 'document'
  sent_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  read_at DATETIME
);

-- Migração 4: Tabela de configurações de IA
CREATE TABLE IF NOT EXISTS ia_settings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  model_name TEXT NOT NULL, -- 'groq', 'ollama', etc.
  api_key TEXT NOT NULL,
  prompt_template TEXT,
  temperature REAL DEFAULT 0.7,
  max_tokens INTEGER DEFAULT 1000,
  enabled INTEGER NOT NULL DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Migração 5: Tabela de notificações de push
CREATE TABLE IF NOT EXISTS push_subscriptions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  subscription_data TEXT NOT NULL,
  endpoint TEXT NOT NULL,
  keys TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);