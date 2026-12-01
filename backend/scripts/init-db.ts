import { initDatabase } from "../src/data/database";
import path from "path";
import * as fs from "fs";

// Resolve the migrations path
const migrationsPath = path.join(__dirname, "..", "data", "migrations");
const files = fs.readdirSync(migrationsPath)
  .filter(f => f.endsWith(".sql"))
  .sort();

// Execute migrations in order
for (const file of files) {
  const filePath = path.join(migrationsPath, file);
  const content = fs.readFileSync(filePath, "utf8");
  
  console.log(`Executando migração: ${file}`);
  const db = await import("../src/data/database").then(m => m.getDatabase());
  await db.exec(content);
}

console.log("Migrações concluídas!");