const fs = require("fs");
const path = require("path");
const Database = require("better-sqlite3");

const dbPath = path.join(__dirname, "..", "data", "nexa-ai.db");
const migrationsPath = path.join(__dirname, "..", "data", "migrations");

console.log("Inicializando banco de dados...");

const files = fs.readdirSync(migrationsPath)
  .filter(f => f.endsWith(".sql"))
  .sort();

try {
  const db = new Database(dbPath);
  
  for (const file of files) {
    const filePath = path.join(migrationsPath, file);
    console.log(`Executando migração: ${file}`);
    db.exec(fs.readFileSync(filePath, "utf8"));
  }
  
  console.log("✅ Migrações concluídas!");
  db.close();
} catch (error) {
  console.error("❌ Erro ao executar migrações:", error);
  process.exit(1);
}