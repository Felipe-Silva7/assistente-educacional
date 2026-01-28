import { School, User, Loader2 } from "lucide-react";
import type { UserData } from "../types";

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
      className="col-span-full border rounded-lg p-4"
      style={{
        backgroundColor: "rgba(25, 103, 210, 0.1)",
        borderColor: "var(--primary-color)",
      }}
    >
      <h3
        className="font-bold mb-3 flex items-center gap-2"
        style={{ color: "var(--primary-color)" }}
      >
        <School className="w-5 h-5" />
        Dados da Instituição
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label
            className="block text-sm font-semibold mb-2"
            style={{ color: "var(--text-primary)" }}
          >
            Escola
          </label>
          <div
            className="w-full rounded-lg border p-3 flex items-center gap-2"
            style={{
              borderColor: "var(--border-color)",
              backgroundColor: "var(--card-bg)",
            }}
          >
            <School
              className="w-4 h-4"
              style={{ color: "var(--text-tertiary)" }}
            />
            <span style={{ color: "var(--text-primary)" }}>
              {activeProfile?.name ||
                activeProfile?.institution ||
                "Nenhuma escola selecionada"}
            </span>
          </div>
        </div>

        <div>
          <label
            className="block text-sm font-semibold mb-2"
            style={{ color: "var(--text-primary)" }}
          >
            Professor(a)
          </label>
          {loadingUser ? (
            <div
              className="w-full rounded-lg border p-3 flex items-center gap-2"
              style={{
                borderColor: "var(--border-color)",
                backgroundColor: "var(--bg-accent)",
              }}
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
                className="w-full rounded-lg border p-3 focus:ring-2 outline-none pl-10"
                style={{
                  borderColor: "var(--border-color)",
                  backgroundColor: "var(--card-bg)",
                  color: "var(--text-primary)",
                }}
                placeholder="Nome do professor"
              />
              <User
                className="absolute left-3 top-3.5 w-4 h-4"
                style={{ color: "var(--text-tertiary)" }}
              />
            </div>
          )}
        </div>
      </div>

      {userData && (
        <div
          className="mt-3 pt-3 border-t"
          style={{ borderColor: "var(--border-color)" }}
        >
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            <strong>Usuário:</strong> {userData.email}
            {userData.institution && ` • ${userData.institution}`}
            {userData.city && ` • ${userData.city}`}
          </p>
        </div>
      )}
    </div>
  );
};
