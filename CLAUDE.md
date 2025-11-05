# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Agente simple con **Claude Agent SDK** (TypeScript) que usa validación Zod y system prompts personalizables.

## Development Commands

```bash
# Desarrollo con tsx (recomendado)
npm run dev

# Con argumentos CLI
npm run dev -- --pdf_path=path/to/file.pdf

# Compilar y ejecutar
npm run build
npm start
```

**Sistema operativo**: Windows (bash en Windows)

## Configuration

Crea `.env` basándote en `.env.example`:

```bash
# Requerido
ANTHROPIC_API_KEY=sk-ant-api03-...

# Opcional (valores por defecto)
MODEL_ID=haiku              # Opciones: haiku, sonnet, opus
MAX_TURNS=30                # Número máximo de iteraciones
```

## Architecture

### Entry Point
- **src/index.ts**: Punto de entrada principal
  - Usa `query()` del Claude Agent SDK
  - Carga system prompt desde `.claude/prompts/agent.md`
  - Carga user prompt desde `.claude/prompts/user-prompt.md`
  - Procesa argumentos CLI con `parseArgs()`
  - Valida todas las opciones con Zod antes de pasarlas al SDK

### Validation Layer
- **src/schemas.ts**: Esquemas Zod para validación type-safe
  - `agentOptionsSchema`: Valida opciones del agente
  - `agentMessageSchema`: Valida mensajes del SDK
  - `systemPromptSchema`: Valida system prompts (string o preset con append)

### System Prompt
- **src/system-prompt.ts**: Carga prompts desde archivos
  - Retorna objeto `{ type: 'preset', preset: 'claude_code', append: '...' }`
  - Lee `.claude/prompts/agent.md` como instrucciones adicionales
  - Si no existe el archivo, usa preset solo

### User Prompt
- **src/user-prompt.ts**: Carga y procesa user prompts
  - Lee `.claude/prompts/user-prompt.md`
  - Reemplaza variables como `{pdf_path}` con valores de CLI

### CLI Arguments
- **src/args-parser.ts**: Parser de argumentos de línea de comandos
  - Soporta: `--pdf_path="..."` y `--pdf_path ...`

## Module System

- **type: "module"** en package.json (ESM)
- TypeScript compilado a ESNext con `moduleResolution: "bundler"`
- **Importante**: Los imports deben incluir extensión `.js`
  ```typescript
  import { foo } from './schemas.js'  // ✅ Correcto
  import { foo } from './schemas'     // ❌ Error
  ```

## Key Technical Details

### SDK Configuration Pattern

```typescript
const messages = query({
  prompt: loadUserPrompt(process.cwd(), { pdf_path: args.pdf_path }),
  options: {
    model: process.env.MODEL_ID || 'haiku',
    cwd: process.cwd(),
    maxTurns: parseInt(process.env.MAX_TURNS || '30'),
    settingSources: ['project'],  // Carga settings desde .claude/
    systemPrompt: loadSystemPrompt(process.cwd()),
    allowedTools: ['Skill', 'Read', 'Write', 'Bash', 'Glob', 'Grep']
  }
});
```

### System Prompt con Preset

**Importante**: Usar preset `claude_code` en lugar de string simple

```typescript
// ✅ Correcto
systemPrompt: {
  type: 'preset',
  preset: 'claude_code',
  append: '...'  // Instrucciones adicionales
}

// ❌ Incorrecto
systemPrompt: 'You are an agent...'
```
