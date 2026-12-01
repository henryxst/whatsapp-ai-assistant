const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

// Função principal
(async () => {
  try {
    // Garantir que a pasta data exista
    const dataDir = path.join(__dirname, 'data');
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

    // Conectar ao banco SQLite (na memória ou arquivo)
    const dbPath = path.join(dataDir, 'nexa-ai.db');
    const db = new DatabaseSync(dbPath);

    // Executar migrações (criar tabelas)
    console.log('Criando tabelas no banco de dados...');
    
    const schema = `
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'viewer',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS conversations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      contact_number TEXT NOT NULL,
      last_message TEXT,
      last_message_at DATETIME,
      status TEXT NOT NULL DEFAULT 'active',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      conversation_id INTEGER NOT NULL,
      sender TEXT NOT NULL,
      content TEXT NOT NULL,
      type TEXT DEFAULT 'text',
      sent_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      read_at DATETIME
    );

    CREATE TABLE IF NOT EXISTS ia_settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      model_name TEXT NOT NULL,
      api_key TEXT,
      prompt_template TEXT,
      temperature REAL DEFAULT 0.7,
      max_tokens INTEGER DEFAULT 1000,
      enabled INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS push_subscriptions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      subscription_data TEXT NOT NULL,
      endpoint TEXT NOT NULL,
      keys TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    `;

    db.exec(schema);
    db.close();
    console.log('✅ Migrações concluídas! Banco criado em:', dbPath);
  } catch (error) {
    console.error('❌ Erro ao criar banco:', error);
    process.exit(1);
  }
})();
