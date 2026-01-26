import { School, User, Loader2 } from "lucide-react";
import type { UserData, FormData } from "../types";

interface SchoolInfoSectionProps {
  isDark: boolean;
  activeProfile: any;
  userData: UserData | null;
  loadingUser: boolean;
  professorName: string;
  onProfessorNameChange: (value: string) => void;
}

export const SchoolInfoSection: React.FC<SchoolInfoSectionProps> = ({
  isDark,
  activeProfile,
  userData,
  loadingUser,
  professorName,
  onProfessorNameChange,
}) => {
  return (
    <div
      className={`col-span-full ${
        isDark ? "bg-blue-900/30 border-blue-800" : "bg-blue-50 border-blue-200"
      } border rounded-lg p-4`}
    >
      <h3
        className={`font-bold ${
          isDark ? "text-blue-300" : "text-blue-900"
        } mb-3 flex items-center gap-2`}
      >
        <School className="w-5 h-5" />
        Dados da Instituição
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label
            className={`block text-sm font-semibold ${
              isDark ? "text-gray-300" : "text-gray-700"
            } mb-2`}
          >
            Escola
          </label>
          <div
            className={`w-full rounded-lg border ${
              isDark
                ? "border-gray-700 bg-gray-700/50 text-gray-200"
                : "border-gray-300 bg-white text-gray-900"
            } p-3 flex items-center gap-2`}
          >
            <School
              className={`w-4 h-4 ${isDark ? "text-gray-500" : "text-gray-400"}`}
            />
            <span>
              {activeProfile?.name ||
                activeProfile?.institution ||
                "Nenhuma escola selecionada"}
            </span>
          </div>
        </div>

        <div>
          <label
            className={`block text-sm font-semibold ${
              isDark ? "text-gray-300" : "text-gray-700"
            } mb-2`}
          >
            Professor(a)
          </label>
          {loadingUser ? (
            <div
              className={`w-full rounded-lg border ${
                isDark
                  ? "border-gray-700 bg-gray-700/50 text-gray-400"
                  : "border-gray-300 bg-gray-100 text-gray-500"
              } p-3 flex items-center gap-2`}
            >
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Carregando...</span>
            </div>
          ) : (
            <div className="relative">
              <input
                type="text"
                value={professorName}
                onChange={(e) => onProfessorNameChange(e.target.value)}
                className={`w-full rounded-lg border ${
                  isDark
                    ? "border-gray-700 bg-gray-700/50 text-gray-100 focus:ring-indigo-400"
                    : "border-gray-300 bg-white text-gray-900 focus:ring-indigo-500"
                } p-3 focus:ring-2 outline-none pl-10`}
                placeholder="Nome do professor"
              />
              <User
                className={`absolute left-3 top-3.5 w-4 h-4 ${
                  isDark ? "text-gray-500" : "text-gray-400"
                }`}
              />
            </div>
          )}
        </div>
      </div>

      {userData && (
        <div
          className={`mt-3 pt-3 border-t ${
            isDark ? "border-blue-800" : "border-blue-200"
          }`}
        >
          <p
            className={`text-xs ${isDark ? "text-blue-300" : "text-blue-700"}`}
          >
            <strong>Usuário:</strong> {userData.email}
            {userData.institution && ` • ${userData.institution}`}
            {userData.city && ` • ${userData.city}`}
          </p>
        </div>
      )}
    </div>
  );
};
