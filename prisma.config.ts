import { defineConfig } from "@prisma/config"
import path from "node:path"
import * as dotenv from "dotenv" // <--- Importamos dotenv

// Cargamos el .env manualmente
dotenv.config()

export default defineConfig({
  schema: path.join(process.cwd(), "prisma", "schema.prisma"),
  datasource: {
    // Usamos el operador de coalescencia para asegurar que no sea undefined
    url: process.env.DATABASE_URL || "postgresql://postgres:podereterno1@localhost:5432/origen_coffee",
  },
  migrations: {
    seed: "npx tsx ./prisma/seed.ts", 
  },
})