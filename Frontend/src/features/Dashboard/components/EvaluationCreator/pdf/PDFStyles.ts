export const PDF_STYLES = `
  @media print {
    * {
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      color-adjust: exact !important;
    }
    
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      background: white;
    }
    
    body {
      margin: 0;
      padding: 20mm;
    }
    
    .no-print {
      display: none !important;
    }
    
    .print-container {
      width: 210mm;
      height: 297mm;
      margin: 0 auto;
      padding: 20mm;
      background: white;
      box-shadow: none;
      page-break-after: always;
    }
    
    .print-container:last-child {
      page-break-after: avoid;
    }
    
    /* Cores institucionais */
    .header-box {
      border-color: #1e40af !important;
      color: #1e3a8a !important;
    }
    
    .section-title {
      color: #1e3a8a !important;
      border-color: #1e40af !important;
    }
    
    /* Não quebra elementos importantes */
    .question-block {
      page-break-inside: avoid;
    }
    
    .answer-space {
      page-break-inside: avoid;
    }
  }
  
  /* Espaçamento responsivo */
  @media print {
    @page {
      size: A4;
      margin: 20mm;
    }
  }
`;

export const injectPrintStyles = () => {
  const style = document.createElement("style");
  style.textContent = PDF_STYLES;
  document.head.appendChild(style);

  return () => {
    document.head.removeChild(style);
  };
};
