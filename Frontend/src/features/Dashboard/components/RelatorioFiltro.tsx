import { useState } from "react";
import { Filter, Download, BarChart3 } from "lucide-react";

// ===== TIPOS =====
export interface FiltroRelatorioConfig {
  periodo: "hoje" | "semana" | "mes" | "trimestre" | "ano";
  turma: string;
  numAlunos: number | null;
  materia: string;
}

interface RelatorioFiltroProps {
  apiBaseUrl: string;
  apiToken?: string;
  onApplyFilters: (config: FiltroRelatorioConfig, data: any) => void;
  loading?: boolean;
}

// ===== COMPONENTE =====
export default function RelatorioFiltro({
  apiBaseUrl,
  apiToken,
  onApplyFilters,
  loading = false,
}: RelatorioFiltroProps) {
  const [filtros, setFiltros] = useState<FiltroRelatorioConfig>({
    periodo: "mes",
    turma: "todas",
    numAlunos: null,
    materia: "todas",
  });

  const [localLoading, setLocalLoading] = useState(false);

  // ===== BUSCAR RELATÓRIOS =====
  const handleApplyFilters = async () => {
    setLocalLoading(true);

    try {
      // Construir query params
      const params = new URLSearchParams({
        period: filtros.periodo,
        class: filtros.turma,
        subject: filtros.materia,
      });

      if (filtros.numAlunos) {
        params.append("limit", filtros.numAlunos.toString());
      }

      // Buscar relatórios
      const reportsResponse = await fetch(
        `${apiBaseUrl}/api/v1/reports?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${apiToken}`,
            "Content-Type": "application/json",
          },
        },
      );

      let reportsData = null;
      if (reportsResponse.ok) {
        reportsData = await reportsResponse.json();
      }

      // Buscar notas e desempenho
      const gradesResponse = await fetch(
        `${apiBaseUrl}/api/v1/activity-grades?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${apiToken}`,
            "Content-Type": "application/json",
          },
        },
      );

      let gradesData = null;
      if (gradesResponse.ok) {
        gradesData = await gradesResponse.json();
      }

      // Combinar dados
      const combinedData = {
        filters: filtros,
        reports: reportsData,
        grades: gradesData,
        timestamp: new Date().toISOString(),
      };

      onApplyFilters(filtros, combinedData);
    } catch (error) {
      console.error("Erro ao aplicar filtros:", error);
    } finally {
      setLocalLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* TÍTULO */}
      <div className="flex items-center gap-2 mb-6">
        <Filter className="w-5 h-5 text-blue-500" />
        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
          Filtros de Relatório
        </h4>
      </div>

      {/* GRID DE FILTROS */}
      <div className="grid grid-cols-2 gap-4">
        {/* PERÍODO */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            📅 Período
          </label>
          <select
            value={filtros.periodo}
            onChange={(e) =>
              setFiltros({
                ...filtros,
                periodo: e.target.value as FiltroRelatorioConfig["periodo"],
              })
            }
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="hoje">Hoje</option>
            <option value="semana">Esta Semana</option>
            <option value="mes">Este Mês</option>
            <option value="trimestre">Este Trimestre</option>
            <option value="ano">Este Ano</option>
          </select>
        </div>

        {/* TURMAS */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            🏫 Turma
          </label>
          <select
            value={filtros.turma}
            onChange={(e) =>
              setFiltros({
                ...filtros,
                turma: e.target.value,
              })
            }
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="todas">Todas as Turmas</option>
            <option value="6a">6º Ano A</option>
            <option value="6b">6º Ano B</option>
            <option value="7a">7º Ano A</option>
            <option value="7b">7º Ano B</option>
            <option value="8a">8º Ano A</option>
            <option value="8b">8º Ano B</option>
            <option value="9a">9º Ano A</option>
            <option value="9b">9º Ano B</option>
          </select>
        </div>

        {/* MATÉRIAS */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            📚 Matéria
          </label>
          <select
            value={filtros.materia}
            onChange={(e) =>
              setFiltros({
                ...filtros,
                materia: e.target.value,
              })
            }
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="todas">Todas as Matérias</option>
            <option value="matematica">Matemática</option>
            <option value="portugues">Português</option>
            <option value="ciencias">Ciências</option>
            <option value="historia">História</option>
            <option value="geografia">Geografia</option>
            <option value="educacao-fisica">Educação Física</option>
            <option value="artes">Artes</option>
            <option value="ingles">Inglês</option>
          </select>
        </div>

        {/* NÚMERO DE ALUNOS */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            👥 Top Alunos (opcional)
          </label>
          <input
            type="number"
            min="1"
            max="100"
            placeholder="Ex: 25"
            value={filtros.numAlunos || ""}
            onChange={(e) =>
              setFiltros({
                ...filtros,
                numAlunos: e.target.value ? parseInt(e.target.value, 10) : null,
              })
            }
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Deixe em branco para todos os alunos
          </p>
        </div>
      </div>

      {/* RESUMO DO FILTRO */}
      <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
        <p className="text-sm text-gray-700 dark:text-gray-300">
          <strong>Resumo:</strong> Relatório de{" "}
          <span className="text-blue-600 dark:text-blue-400">
            {filtros.materia === "todas"
              ? "todas as matérias"
              : filtros.materia}
          </span>
          {" | "}
          <span className="text-blue-600 dark:text-blue-400">
            {filtros.turma === "todas"
              ? "todas as turmas"
              : filtros.turma.toUpperCase()}
          </span>
          {" | "}
          <span className="text-blue-600 dark:text-blue-400">
            {filtros.periodo === "mes"
              ? "este mês"
              : filtros.periodo === "semana"
                ? "esta semana"
                : filtros.periodo === "trimestre"
                  ? "este trimestre"
                  : filtros.periodo === "ano"
                    ? "este ano"
                    : "hoje"}
          </span>
          {filtros.numAlunos && (
            <>
              {" | "}
              <span className="text-blue-600 dark:text-blue-400">
                Top {filtros.numAlunos}
              </span>
            </>
          )}
        </p>
      </div>

      {/* BOTÕES */}
      <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={handleApplyFilters}
          disabled={localLoading || loading}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors"
        >
          {localLoading || loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Carregando...
            </>
          ) : (
            <>
              <BarChart3 className="w-4 h-4" />
              Gerar Relatório
            </>
          )}
        </button>
      </div>

      {/* INFORMAÇÕES */}
      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <p className="text-xs text-gray-600 dark:text-gray-400">
          💡 <strong>Dica:</strong> Este relatório irá gerar uma análise com
          dados de desempenho, notas, atividades e recomendações pedagógicas
          para os alunos filtrados.
        </p>
      </div>
    </div>
  );
}
