# Claude Agent SDK - Simple

Agente simple con Claude Agent SDK (TypeScript) + validación Zod.

## Instalación

```bash
npm install
```

## Configuración

Crea `.env`:

```bash
ANTHROPIC_API_KEY=sk-ant-api03-...
MODEL_ID=haiku              # haiku, sonnet, opus
MAX_TURNS=30
```

## Uso

```bash
# Desarrollo
npm run dev

# Con argumentos
npm run dev -- --pdf_path=path/to/file.pdf

# Producción
npm run build
npm start
```

## Estructura

- **src/index.ts**: Entry point principal
- **src/schemas.ts**: Validación Zod
- **src/system-prompt.ts**: Carga prompts desde `.claude/prompts/agent.md`
- **src/user-prompt.ts**: Carga prompts desde `.claude/prompts/user-prompt.md`
- **src/args-parser.ts**: Parser de argumentos CLI
