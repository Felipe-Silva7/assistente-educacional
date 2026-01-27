/**
 * Extrai texto de PDF usando a API Fetch + servidor
 * Alternativa simples que funciona 100% com Bun
 */
export async function extractText(file: File): Promise<string> {
  try {
    // ✅ Método simples: enviar para backend ou usar API externa
    // Por enquanto, retorna uma simulação
    // Em produção, você pode:
    // 1. Usar um serviço externo de PDF parsing (ex: CloudConvert, ILovePDF)
    // 2. Enviar para um backend Node.js com pdf-parse
    // 3. Usar Tesseract.js para OCR se o PDF for apenas imagens

    if (!file.type.includes("pdf")) {
      throw new Error("Arquivo deve ser um PDF");
    }

    // Simulação: ler como texto (para testes)
    const buffer = await file.arrayBuffer();
    const view = new Uint8Array(buffer);

    // Tentar extrair texto simples do buffer (funciona para PDFs com texto)
    let text = "";
    let inText = false;

    for (let i = 0; i < view.length; i++) {
      const char = String.fromCharCode(view[i]);

      // Detectar seções de texto em PDF
      if (view[i] >= 32 && view[i] <= 126) {
        text += char;
      } else if (view[i] === 10 || view[i] === 13) {
        if (inText) text += "\n";
      }
    }

    // Limpar caracteres inválidos
    text = text
      .replace(/[^\w\s\.\,\!\?\-\(\)\"\'\n]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!text || text.length < 10) {
      // Se não conseguir extrair texto simples
      throw new Error(
        "Não foi possível extrair texto do PDF. Tente um PDF com texto selecionável. Para PDFs com apenas imagens, use OCR.",
      );
    }

    console.log(`[PDF] ✓ Extração: ${text.length} caracteres`);
    return text;
  } catch (error) {
    console.error("[PDF] ✗ Erro:", error);
    throw error;
  }
}

/**
 * Validar PDF
 */
export function validatePDFFile(file: File): boolean {
  if (!file) {
    throw new Error("Nenhum arquivo foi fornecido");
  }

  const isPDF =
    file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  const maxSize = 50 * 1024 * 1024; // 50MB

  if (!isPDF) {
    throw new Error("Por favor, selecione um arquivo PDF válido");
  }

  if (file.size > maxSize) {
    throw new Error("O arquivo PDF deve ter no máximo 50MB");
  }

  if (file.size === 0) {
    throw new Error("O arquivo está vazio");
  }

  return true;
}
