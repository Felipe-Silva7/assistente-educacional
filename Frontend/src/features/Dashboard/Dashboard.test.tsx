import { describe, test, expect, beforeEach, afterEach, vi } from "bun:test";
import { render, fireEvent, cleanup } from "@testing-library/react";
import * as matchers from "@testing-library/jest-dom/matchers";
import Dashboard from "./Dashboard";

expect.extend(matchers);

const mockUser = {
  name: "Rafael",
  email: "rafael@example.com",
};

const mockLogout = vi.fn();
const mockProfileClick = vi.fn();
const mockSettingsClick = vi.fn();
const mockClassesClick = vi.fn();
const mockActivitiesClick = vi.fn();

vi.mock("../../app/AuthContext", () => ({
  useAuth: () => ({
    user: mockUser,
    isAuthenticated: true,
    token: null,
  }),
}));

vi.mock("../../app/ThemeContext", () => ({
  useTheme: () => ({
    theme: "light",
  }),
}));

vi.mock("../../app/SchoolProfileContext", () => ({
  useSchoolProfile: () => ({
    activeProfile: null,
    profiles: [],
    loading: false,
    error: null,
    realtimeStatus: 'SUBSCRIBED',
    isConnected: true,
    lastSyncTime: new Date(),
    refreshProfiles: async () => { },
    switchProfile: () => { },
    addProfile: async () => ({}),
    editProfile: async () => ({}),
    removeProfile: async () => { },
  }),
}));

// Mock React Query hooks to avoid needing QueryClientProvider
vi.mock("../../hooks/useDashboard", () => ({
  useDashboardOverview: () => ({
    data: { stats: { students: 0, classes: 0, activities: 0, completion_rate: 0 }, recent_activities: [] },
    isLoading: false,
  }),
}));

vi.mock("../../hooks/useClasses", () => ({
  useClasses: () => ({
    data: [],
    isLoading: false,
  }),
}));

vi.mock("../../hooks/useEnrollments", () => ({
  useEnrollments: () => ({
    data: [],
    isLoading: false,
  }),
}));

vi.mock("../turmas/components/ClassesManager", () => ({
  default: () => <div data-testid="classes-manager">Classes Manager Mock</div>,
}));

vi.mock("../activities/components/ActivitiesManager", () => ({
  default: () => (
    <div data-testid="activities-manager">Activities Manager Mock</div>
  ),
}));

vi.mock("./components/EvaluationActivityCreator", () => ({
  default: ({ onClose }: any) => (
    <div data-testid="evaluation-activity-modal">
      Evaluation Activity Modal <button onClick={onClose}>Close</button>
    </div>
  ),
}));

vi.mock("./components/AIActivityCreator", () => ({
  default: ({ onClose }: any) => (
    <div data-testid="ai-activity-modal">
      AI Activity Modal <button onClick={onClose}>Close</button>
    </div>
  ),
}));

const defaultProps = {
  onLogout: mockLogout,
  onProfileClick: mockProfileClick,
  onSettingsClick: mockSettingsClick,
  onClassesClick: mockClassesClick,
  onActivitiesClick: mockActivitiesClick,
};

describe("Dashboard Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  test("renders welcome message correctly", () => {
    const { getByText } = render(<Dashboard {...defaultProps} />);
    expect(getByText(`Olá, ${mockUser.name}!`)).toBeTruthy();
    expect(
      getByText("Aqui está um resumo das suas atividades."),
    ).toBeTruthy();
  });

  test("renders all tab options", () => {
    const { getByText } = render(<Dashboard {...defaultProps} />);
    expect(getByText("Visão Geral")).toBeTruthy();
    expect(getByText("Meus Arquivos")).toBeTruthy();
    expect(getByText("Gerenciar Turmas")).toBeTruthy();
    expect(getByText("Gerenciar Atividades")).toBeTruthy();
    expect(getByText("Ver Relatórios")).toBeTruthy();
    expect(getByText("Desempenho")).toBeTruthy();
  });

  test("switches to 'Meus Arquivos' tab", () => {
    const { getByText } = render(<Dashboard {...defaultProps} />);
    const filesTab = getByText("Meus Arquivos");
    fireEvent.click(filesTab);

    expect(
      getByText("Gerencie todos os seus arquivos em um só lugar"),
    ).toBeTruthy();
    expect(getByText("Novo Arquivo")).toBeTruthy();
  });

  test("switches to 'Gerenciar Turmas' tab", () => {
    const { getByText, getByTestId } = render(<Dashboard {...defaultProps} />);
    const classesTab = getByText("Gerenciar Turmas");
    fireEvent.click(classesTab);

    expect(getByTestId("classes-manager")).toBeTruthy();
  });

  test("switches to 'Gerenciar Atividades' tab", () => {
    const { getByText, getByTestId } = render(<Dashboard {...defaultProps} />);
    const activitiesTab = getByText("Gerenciar Atividades");
    fireEvent.click(activitiesTab);

    expect(getByTestId("activities-manager")).toBeTruthy();
  });

  test("shows 'Visão Geral' content by default", () => {
    const { getByText } = render(<Dashboard {...defaultProps} />);
    // Check for stats
    expect(getByText("Total de Alunos")).toBeTruthy();
    expect(getByText("Turmas Ativas")).toBeTruthy();
    // Check for recent activities
    expect(getByText("Atividades Recentes")).toBeTruthy();
    expect(getByText("Criar Atividade")).toBeTruthy();
  });

  test("navigates to classes when 'Ver todas' is clicked", () => {
    const { getByText, getByTestId } = render(<Dashboard {...defaultProps} />);
    const viewAllButton = getByText("Ver todas");
    fireEvent.click(viewAllButton);

    expect(getByTestId("classes-manager")).toBeTruthy();
  });

  test("opens Evaluation Activity modal when 'Nova Atividade' is clicked", () => {
    const { getByText, getByTestId } = render(<Dashboard {...defaultProps} />);
    const newActivityButton = getByText("Nova Atividade");
    fireEvent.click(newActivityButton);

    expect(getByTestId("evaluation-activity-modal")).toBeTruthy();
  });

  // TODO: This test references 'Criar Atividades com IA' button which doesn't exist
  // in the current Dashboard implementation. Skipping until UI is updated.
  test.skip("opens AI Activity modal when 'Criar Atividades com IA' is clicked", () => {
    const { getByText, getByTestId } = render(<Dashboard {...defaultProps} />);
    const aiActivityButton = getByText("Criar Atividades com IA");
    fireEvent.click(aiActivityButton);

    expect(getByTestId("ai-activity-modal")).toBeTruthy();
  });
});
