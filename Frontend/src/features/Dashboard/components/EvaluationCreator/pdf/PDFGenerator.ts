import type {
  FormData,
  GeneratedContent,
  EvaluationType_Option,
} from "../types";
import { EVALUATION_TYPES } from "../constants";
import { formatDate } from "../utils";

/**
 * Normaliza dados do N8N para o formato esperado
 */
export const normalizeN8nResponse = (data: any): GeneratedContent => {
  // Se for um array, pega o primeiro item
  const item = Array.isArray(data) ? data[0] : data;

  // Se tiver estrutura N8N nova (com plano_aula e avaliacao)
  if (item?.plano_aula && item?.avaliacao) {
    const questoesObjetivas = item.avaliacao.questoes_objetivas?.questoes || [];
    const questoesDissertativas =
      item.avaliacao.questoes_dissertativas?.questoes || [];

    const result = {
      orientacoes_professor: item.plano_aula.orientacoes_professor || [],
      estrutura_avaliacao: {
        questoes_objetivas: {
          valor_cada: item.avaliacao.questoes_objetivas?.valor_cada || "0.4",
          exemplos: questoesObjetivas.map((q: any) => ({
            numero: q.numero,
            enunciado: q.texto,
            alternativas: [
              `a) ${q.opcoes?.a || "Opção A"}`,
              `b) ${q.opcoes?.b || "Opção B"}`,
              `c) ${q.opcoes?.c || "Opção C"}`,
              `d) ${q.opcoes?.d || "Opção D"}`,
            ],
          })),
        },
        questoes_dissertativas: {
          exemplos: questoesDissertativas.map((q: any) => ({
            numero: q.numero,
            enunciado: q.texto,
            valor: q.valor || "2.00",
          })),
        },
      },
    };

    return result;
  }

  // Se for estrutura antiga, retorna como está
  return item;
};

export const generateProvaHTML = (
  formData: FormData,
  generatedContent: GeneratedContent,
  userData: any,
): string => {
  const evaluationType = EVALUATION_TYPES.find((t) => t.id === formData.type);

  return `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${formData.title}</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #333;
          line-height: 1.6;
        }
        .container {
          width: 210mm;
          height: 297mm;
          padding: 20mm;
          margin: 0 auto;
          background: white;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }
        .header {
          border-bottom: 2px solid #1e40af;
          padding-bottom: 15px;
          margin-bottom: 20px;
        }
        .school-name {
          font-size: 18px;
          font-weight: bold;
          color: #1e3a8a;
          text-align: center;
          margin-bottom: 5px;
          text-transform: uppercase;
        }
        .professor-name {
          font-size: 12px;
          color: #666;
          text-align: center;
          margin-bottom: 10px;
        }
        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 10px;
          font-size: 11px;
          background: #f0f4ff;
          padding: 10px;
          border: 1px solid #1e40af;
          border-radius: 4px;
          margin-bottom: 10px;
        }
        .info-item strong {
          color: #1e3a8a;
        }
        .student-info {
          margin-top: 10px;
          font-size: 11px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .title-section {
          text-align: center;
          margin: 20px 0;
        }
        .title-section h1 {
          font-size: 16px;
          color: #1e3a8a;
          margin-bottom: 5px;
          font-weight: bold;
        }
        .title-section p {
          font-size: 11px;
          color: #666;
        }
        .instructions {
          background: #e0f0ff;
          border-left: 4px solid #1e40af;
          padding: 10px;
          margin: 15px 0;
          font-size: 11px;
          border-radius: 3px;
        }
        .section {
          margin: 15px 0;
        }
        .section-title {
          font-size: 13px;
          font-weight: bold;
          color: #1e3a8a;
          border-bottom: 2px solid #1e40af;
          padding-bottom: 5px;
          margin-bottom: 10px;
        }
        .question {
          margin: 10px 0;
          page-break-inside: avoid;
        }
        .question-number {
          display: inline-block;
          background: #e0f0ff;
          color: #1e3a8a;
          padding: 2px 8px;
          border-radius: 3px;
          font-weight: bold;
          margin-right: 5px;
          font-size: 11px;
        }
        .question-text {
          font-size: 11px;
          margin: 5px 0;
          color: #333;
        }
        .alternatives {
          margin-left: 20px;
          font-size: 10px;
          margin-top: 5px;
        }
        .alternative {
          margin: 3px 0;
        }
        .answer-box {
          border: 2px dashed #999;
          padding: 30px;
          margin: 10px 0;
          min-height: 60px;
          background: #fafafa;
          font-size: 10px;
          color: #999;
        }
        .footer {
          margin-top: 30px;
          padding-top: 10px;
          border-top: 2px solid #1e40af;
          text-align: center;
          font-size: 10px;
          color: #666;
        }
        .value-badge {
          color: #1e40af;
          font-weight: bold;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <!-- Header -->
        <div class="header">
          <div class="school-name">${formData.schoolName || "NOME DA ESCOLA"}</div>
          <div class="professor-name">Professor(a): ${formData.professorName || "Nome do Professor"}</div>
          
          <div class="info-grid">
            <div class="info-item"><strong>Disciplina:</strong> ${formData.subject}</div>
            <div class="info-item"><strong>Turma:</strong> ${formData.class}</div>
            <div class="info-item"><strong>Data:</strong> ${formatDate(formData.dueDate)}</div>
          </div>
          
          <div class="student-info">
            <div><strong>Aluno(a):</strong> ___________________________________</div>
            <div><strong>Nota:</strong> _____________</div>
          </div>
        </div>

        <!-- Title -->
        <div class="title-section">
          <h1>${formData.title}</h1>
          <p>${evaluationType?.label} - Valor: ${formData.weight} pontos</p>
        </div>

        <!-- Instructions -->
        ${
          generatedContent.orientacoes_professor
            ? `
          <div class="instructions">
            <strong>Instruções:</strong>
            <ul style="margin: 5px 0 0 20px;">
              ${generatedContent.orientacoes_professor
                .slice(0, 3)
                .map((inst: string) => `<li>${inst}</li>`)
                .join("")}
            </ul>
          </div>
        `
            : ""
        }

        <!-- Objective Questions -->
        ${
          generatedContent.estrutura_avaliacao?.questoes_objetivas
            ? `
          <div class="section">
            <div class="section-title">
              Parte I - Questões Objetivas (${generatedContent.estrutura_avaliacao.questoes_objetivas.valor_cada} pontos cada)
            </div>
            ${generatedContent.estrutura_avaliacao.questoes_objetivas.exemplos
              .map(
                (questao: any) => `
              <div class="question">
                <span class="question-number">${questao.numero}</span>
                <span class="question-text">${questao.enunciado}</span>
                <div class="alternatives">
                  ${questao.alternativas
                    .map(
                      (alt: string) =>
                        `<div class="alternative">☐ ${alt}</div>`,
                    )
                    .join("")}
                </div>
              </div>
            `,
              )
              .join("")}
          </div>
        `
            : ""
        }

        <!-- Essay Questions -->
        ${
          generatedContent.estrutura_avaliacao?.questoes_dissertativas
            ? `
          <div class="section">
            <div class="section-title">Parte II - Questões Dissertativas</div>
            ${generatedContent.estrutura_avaliacao.questoes_dissertativas.exemplos
              .map(
                (questao: any) => `
              <div class="question">
                <span class="question-number">${questao.numero}</span>
                <span class="question-text">
                  ${questao.enunciado}
                  <span class="value-badge">(${questao.valor} pontos)</span>
                </span>
                <div class="answer-box">Espaço para resposta</div>
              </div>
            `,
              )
              .join("")}
          </div>
        `
            : ""
        }

        <!-- Footer -->
        <div class="footer">
          <p>Boa prova! 📚</p>
          ${
            generatedContent.habilidades_bncc
              ? `<p>Avaliação alinhada à BNCC - Habilidades: ${generatedContent.habilidades_bncc.map((h: any) => h.codigo).join(", ")}</p>`
              : ""
          }
        </div>
      </div>
    </body>
    </html>
  `;
};
