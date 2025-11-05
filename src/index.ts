import { query } from "@anthropic-ai/claude-agent-sdk";
import "dotenv/config";
import {
  validateAgentOptions,
  safeValidateAgentMessage,
  type AgentOptions,
} from "./schemas.js";
import { loadSystemPrompt } from "./system-prompt.js";
import { loadUserPrompt } from "./user-prompt.js";
import { parseArgs } from "./args-parser.js";

/**
 * Agente simple de "Hola Mundo" con Claude Agent SDK
 */
async function main() {
  console.log("🤖 Iniciando agente Claude...\n");

  try {
    // Parsear argumentos CLI
    const args = parseArgs();

    // Cargar system prompt desde archivo
    const systemPrompt = loadSystemPrompt(process.cwd());

    // Cargar user prompt desde archivo (con o sin pdf_path)
    const userPrompt = args.pdf_path
      ? loadUserPrompt(process.cwd(), { pdf_path: args.pdf_path })
      : loadUserPrompt(process.cwd());

    // Configuración del agente con validación Zod
    const maxTurns = parseInt(process.env.MAX_TURNS || "10", 10);

    const options: AgentOptions = validateAgentOptions({
      model: process.env.MODEL_ID || "haiku",
      cwd: process.cwd(),
      maxTurns: maxTurns,
      //settingSources: ["project", "user"], // Comentado para no cargar skills
      settingSources: ["project"], // Comentado para no cargar skills
      systemPrompt: systemPrompt,
    });

    console.log(`📋 Configuración:`);
    console.log(`   Modelo: ${options.model}`);
    console.log(`   CWD: ${options.cwd}`);
    console.log(`   Max Turns: ${options.maxTurns}`);
    if (args.pdf_path) {
      console.log(`   CV Path: ${args.pdf_path}`);
    }
    console.log(
      `   System Prompt: ${systemPrompt.append ? "Claude Code preset + custom append" : "Claude Code preset only"}`,
    );
    console.log(
      `   User Prompt: Cargado desde .claude/prompts/user-prompt.md\n`,
    );

    // Crear el agente con opciones validadas y skills habilitados
    const messages = query({
      prompt: userPrompt,
      options: {
        ...options,
        allowedTools: ["Skill", "Read", "Write", "Bash", "Glob", "Grep"],
      },
    });

    // Procesar las respuestas del agente
    console.log("💬 Conversación:\n");

    for await (const message of messages) {
      // Validar el mensaje con Zod
      const validationResult = safeValidateAgentMessage(message);

      if (!validationResult.success) {
        console.warn(
          "⚠️  Advertencia: Mensaje no válido según el esquema Zod:",
        );
        console.warn(validationResult.error.issues);
      }

      console.log(`[${message.type}]`, message);

      if (message.type === "assistant") {
        console.log("\n🤖 Respuesta del agente:\n");
        // Buscar contenido de texto
        if (message.message && message.message.content) {
          for (const block of message.message.content) {
            if (block.type === "text") {
              console.log(block.text);
            }
          }
        }
      }
    }

    console.log("\n✅ Agente finalizado exitosamente");
  } catch (error) {
    console.error("\n❌ Error al ejecutar el agente:");

    // Manejo específico de errores de validación Zod
    if (error && typeof error === "object" && "issues" in error) {
      console.error("Error de validación Zod:");
      console.error(error);
    } else {
      console.error(error);
    }

    process.exit(1);
  }
}

// Ejecutar el agente
main();
