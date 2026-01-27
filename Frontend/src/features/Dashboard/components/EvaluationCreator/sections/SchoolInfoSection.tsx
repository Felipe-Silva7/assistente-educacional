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
    <div className="col-span-full bg-(--bg-accent) border border-(--border-color) rounded-xl p-4">
      <h3 className="font-bold text-(--primary-color) mb-3 flex items-center gap-2">
        <School className="w-5 h-5" />
        Dados da Instituição
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-(--text-secondary) mb-2">
            Escola
          </label>
          <div className="w-full rounded-lg border border-(--border-color) bg-(--card-bg) text-(--text-primary) p-3 flex items-center gap-2">
            <School className="w-4 h-4 text-(--text-tertiary)" />
            <span>
              {activeProfile?.name ||
                activeProfile?.institution ||
                "Nenhuma escola selecionada"}
            </span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-(--text-secondary) mb-2">
            Professor(a)
          </label>
          {loadingUser ? (
            <div className="w-full rounded-lg border border-(--border-color) bg-(--bg-accent) text-(--text-tertiary) p-3 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Carregando...</span>
            </div>
          ) : (
            <div className="relative">
              <input
                type="text"
                value={professorName}
                onChange={(e) => onProfessorNameChange(e.target.value)}
                className="w-full rounded-lg border border-(--border-color) bg-(--card-bg) text-(--text-primary) p-3 focus:ring-2 focus:ring-(--primary-color) outline-none pl-10 font-medium transition-all"
                placeholder="Nome do professor"
              />
              <User className="absolute left-3 top-3.5 w-4 h-4 text-(--text-tertiary)" />
            </div>
          )}
        </div>
      </div>

      {userData && (
        <div className="mt-3 pt-3 border-t border-(--border-color)">
          <p className="text-xs text-(--text-tertiary)">
            <strong>Usuário:</strong> {userData.email}
            {userData.institution && ` • ${userData.institution}`}
            {userData.city && ` • ${userData.city}`}
          </p>
        </div>
      )}
    </div>
  );
};
