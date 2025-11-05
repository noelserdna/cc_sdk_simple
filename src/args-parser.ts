/**
 * Parsea los argumentos de línea de comandos
 * Soporta formatos:
 *   --pdf_path="path/to/file.pdf"
 *   --pdf_path path/to/file.pdf
 */
export function parseArgs(): { pdf_path?: string } {
  const args = process.argv.slice(2);
  const result: { pdf_path?: string } = {};

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    // Formato: --pdf_path="value" o --pdf_path=value
    if (arg.startsWith('--pdf_path=')) {
      result.pdf_path = arg.split('=')[1].replace(/^["']|["']$/g, '');
    }
    // Formato: --pdf_path value
    else if (arg === '--pdf_path' && i + 1 < args.length) {
      result.pdf_path = args[i + 1].replace(/^["']|["']$/g, '');
      i++; // Skip next arg
    }
  }

  return result;
}
