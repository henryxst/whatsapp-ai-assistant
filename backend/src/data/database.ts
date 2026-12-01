import Database from "better-sqlite3";
import path from "path";
import * as fs from "fs";

// Caminho do banco de dados
const dbPath = path.join(process.cwd(), "data", "nexa-ai.db");

// Instância singleton do banco
let dbInstance: Database;

export function getDatabase(): Database {
  if (!dbInstance) {
    dbInstance = new Database(dbPath);
    // Habilitar WAL mode para melhor concorrência
    dbInstance.pragma("journal_mode = WAL");
  }
  return dbInstance;
}

export const db = getDatabase();

export async function initDatabase() {
  const migrationsPath = path.join(process.cwd(), "data", "migrations");
  
  if (!fs.existsSync(migrationsPath)) {
    console.warn("Pasta de migrações não encontrada:", migrationsPath);
    return;
  }

  const files = fs.readdirSync(migrationsPath)
    .filter(f => f.endsWith(".sql"))
    .sort();

  console.log(`Encontradas ${files.length} migrações`);
  
  for (const file of files) {
    const filePath = path.join(migrationsPath, file);
    console.log(`Executando migração: ${file}`);
    const content = fs.readFileSync(filePath, "utf8");
    dbInstance.exec(content);
  }

  console.log("✅ Migrações concluídas!");
}