import { generateProvaHTML } from "./PDFGenerator";
import type { FormData, GeneratedContent } from "../types";

export const downloadProvaAsPDF = (
  formData: FormData,
  generatedContent: GeneratedContent,
  userData: any,
) => {
  const html = generateProvaHTML(formData, generatedContent, userData);
  const printWindow = window.open("", "", "width=900,height=700");

  if (!printWindow) {
    alert("Por favor, permita pop-ups para gerar o PDF");
    return;
  }

  printWindow.document.write(html);
  printWindow.document.close();

  // Aguardar o documento carregar antes de imprimir
  setTimeout(() => {
    printWindow.print();
  }, 250);
};

export const printProva = () => {
  window.print();
};
