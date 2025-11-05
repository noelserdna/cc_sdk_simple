import { readFileSync } from 'fs';
import { join } from 'path';

/**
 * Carga el user prompt desde el archivo .claude/prompts/user-prompt.md
 *
 * @param baseDir - Directorio base del proyecto (por defecto process.cwd())
 * @param variables - Variables para reemplazar en el prompt (ej: {pdf_path: "..."})
 * @returns Contenido del user prompt con variables reemplazadas
 */
export function loadUserPrompt(baseDir?: string, variables?: Record<string, string>): string {
  const dir = baseDir || process.cwd();
  const promptPath = join(dir, '.claude', 'prompts', 'user-prompt.md');

  try {
    let content = readFileSync(promptPath, 'utf-8');

    // Si hay variables, reemplazarlas
    if (variables) {
      for (const [key, value] of Object.entries(variables)) {
        content = content.replace(new RegExp(`\\{${key}\\}`, 'g'), value);
      }
      return content;
    }

    // Si no hay variables pero el prompt requiere alguna (contiene {})
    // usar un prompt genérico
    if (content.includes('{')) {
      return 'Hola! ¿Cómo puedo ayudarte?';
    }

    return content;
  } catch (error) {
    console.warn(`⚠️  No se encontró user prompt en ${promptPath}`);
    console.warn('   Usando prompt por defecto');

    // Retorna un prompt por defecto
    return 'Hola! ¿Cómo estás? Por favor responde brevemente.';
  }
}
