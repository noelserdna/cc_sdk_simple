import { readFileSync } from 'fs';
import { join } from 'path';

/**
 * Carga el system prompt desde el archivo .claude/prompts/agent.md
 *
 * @param baseDir - Directorio base del proyecto (por defecto process.cwd())
 * @returns Objeto con preset y append para el SDK
 */
export function loadSystemPrompt(baseDir?: string): { type: 'preset'; preset: string; append: string } {
  const dir = baseDir || process.cwd();
  const promptPath = join(dir, '.claude', 'prompts', 'agent.md');

  try {
    const content = readFileSync(promptPath, 'utf-8');

    // Usar preset claude_code con instrucciones adicionales
    return {
      type: 'preset',
      preset: 'claude_code',
      append: content
    };
  } catch (error) {
    console.warn(`⚠️  No se encontró system prompt en ${promptPath}`);
    console.warn('   Usando system prompt por defecto');

    // System prompt mínimo por defecto con preset
    return {
      type: 'preset',
      preset: 'claude_code',
      append: 'You are a CV analysis agent. Return only JSON output without any explanatory text.'
    };
  }
}
