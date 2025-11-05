import { z } from 'zod';

/**
 * Esquema para system prompt usando preset de Claude Code
 */
export const systemPromptPresetSchema = z.object({
  type: z.literal('preset'),
  preset: z.literal('claude_code'),
  append: z.string().optional().describe('Instrucciones adicionales a agregar al preset')
});

/**
 * Esquema para system prompt (puede ser string o preset)
 */
export const systemPromptSchema = z.union([
  z.string().describe('System prompt personalizado completo'),
  systemPromptPresetSchema
]).optional();

/**
 * Esquema para las opciones de configuración del agente
 */
export const agentOptionsSchema = z.object({
  model: z.string().describe('Modelo de Claude a utilizar (alias: haiku/sonnet/opus o model ID completo)'),
  cwd: z.string().describe('Directorio de trabajo actual'),
  maxTurns: z.number().positive().int().optional().describe('Número máximo de turnos de conversación'),
  settingSources: z.array(z.enum(['user', 'project'])).optional().describe('Fuentes de configuración para cargar skills'),
  systemPrompt: systemPromptSchema.describe('System prompt para el agente')
});

export type AgentOptions = z.infer<typeof agentOptionsSchema>;

/**
 * Esquema para bloques de contenido de tipo texto
 */
export const textContentBlockSchema = z.object({
  type: z.literal('text'),
  text: z.string()
});

/**
 * Esquema para bloques de contenido de tipo tool_use
 */
export const toolUseContentBlockSchema = z.object({
  type: z.literal('tool_use'),
  id: z.string(),
  name: z.string(),
  input: z.record(z.string(), z.unknown())
});

/**
 * Esquema para bloques de contenido (puede ser texto o uso de herramienta)
 */
export const contentBlockSchema = z.union([
  textContentBlockSchema,
  toolUseContentBlockSchema,
  z.object({ type: z.string() }).passthrough() // Otros tipos no especificados
]);

export type ContentBlock = z.infer<typeof contentBlockSchema>;

/**
 * Esquema para mensajes del asistente
 */
export const assistantMessageSchema = z.object({
  type: z.literal('assistant'),
  message: z.object({
    id: z.string().optional(),
    role: z.literal('assistant').optional(),
    content: z.array(contentBlockSchema),
    model: z.string().optional(),
    stop_reason: z.string().optional(),
    stop_sequence: z.string().nullable().optional(),
    usage: z.object({
      input_tokens: z.number(),
      output_tokens: z.number()
    }).optional()
  }).optional()
});

/**
 * Esquema para mensajes del usuario
 */
export const userMessageSchema = z.object({
  type: z.literal('user'),
  message: z.object({
    role: z.literal('user'),
    content: z.string()
  }).optional()
});

/**
 * Esquema para mensajes de error
 */
export const errorMessageSchema = z.object({
  type: z.literal('error'),
  error: z.object({
    message: z.string(),
    type: z.string().optional(),
    code: z.string().optional()
  })
});

/**
 * Esquema para cualquier tipo de mensaje del agente
 */
export const agentMessageSchema = z.union([
  assistantMessageSchema,
  userMessageSchema,
  errorMessageSchema,
  z.object({ type: z.string() }).passthrough() // Otros tipos de mensajes
]);

export type AgentMessage = z.infer<typeof agentMessageSchema>;

/**
 * Función helper para validar opciones del agente
 */
export function validateAgentOptions(options: unknown): AgentOptions {
  return agentOptionsSchema.parse(options);
}

/**
 * Función helper para validar mensajes del agente
 */
export function validateAgentMessage(message: unknown): AgentMessage {
  return agentMessageSchema.parse(message);
}

/**
 * Función helper para validación segura (devuelve resultado en lugar de lanzar error)
 */
export function safeValidateAgentOptions(options: unknown) {
  return agentOptionsSchema.safeParse(options);
}

/**
 * Función helper para validación segura de mensajes
 */
export function safeValidateAgentMessage(message: unknown) {
  return agentMessageSchema.safeParse(message);
}
