import { GlobalRegistrator } from "@happy-dom/global-registrator";
GlobalRegistrator.register();

import { describe, test, expect, jest, beforeEach, afterEach } from "bun:test";
import { render, fireEvent, cleanup, within } from "@testing-library/react";
import * as matchers from "@testing-library/jest-dom/matchers";
import Dashboard from "./Dashboard";

// Extend expect with jest-dom matchers
expect.extend(matchers);

// Mocks
const mockUser = {
  name: "Rafael",
  email: "rafael@example.com",
};

const mockLogout = jest.fn();
const mockProfileClick = jest.fn();
const mockSettingsClick = jest.fn();
const mockClassesClick = jest.fn();
const mockActivitiesClick = jest.fn();

// Mock AuthContext
jest.mock("../../app/AuthContext", () => ({
  useAuth: () => ({
    user: mockUser,
    isAuthenticated: true,
  }),
}));

// Mock Child Components
jest.mock("../turmas/components/ClassesManager", () => ({
  default: () => <div data-testid="classes-manager">Classes Manager Mock</div>,
}));

jest.mock("../activities/components/ActivitiesManager", () => ({
  default: () => (
    <div data-testid="activities-manager">Activities Manager Mock</div>
  ),
}));

jest.mock("./components/CreateActivity", () => ({
  default: ({ onClose }: any) => (
    <div data-testid="create-activity-modal">
      Create Activity Modal <button onClick={onClose}>Close</button>
    </div>
  ),
}));

// Setup default props
const defaultProps = {
  onLogout: mockLogout,
  onProfileClick: mockProfileClick,
  onSettingsClick: mockSettingsClick,
  onClassesClick: mockClassesClick,
  onActivitiesClick: mockActivitiesClick,
};

describe("Dashboard Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  test("renders welcome message correctly", () => {
    const { getByText } = render(<Dashboard {...defaultProps} />);
    expect(getByText(`Olá, ${mockUser.name}! 👋`)).toBeInTheDocument();
    expect(
      getByText("Aqui está um resumo das suas atividades hoje")
    ).toBeInTheDocument();
  });

  test("renders all tab options", () => {
    const { getByText } = render(<Dashboard {...defaultProps} />);
    expect(getByText("Visão Geral")).toBeInTheDocument();
    expect(getByText("Meus Arquivos")).toBeInTheDocument();
    expect(getByText("Gerenciar Turmas")).toBeInTheDocument();
    expect(getByText("Gerenciar Atividades")).toBeInTheDocument();
  });

  test("switches to 'Meus Arquivos' tab", () => {
    const { getByText } = render(<Dashboard {...defaultProps} />);
    const filesTab = getByText("Meus Arquivos");
    fireEvent.click(filesTab);

    expect(
      getByText("Gerencie todos os seus arquivos em um só lugar")
    ).toBeInTheDocument();
    expect(getByText("Novo Arquivo")).toBeInTheDocument();
  });

  test("switches to 'Gerenciar Turmas' tab", () => {
    const { getByText, getByTestId } = render(<Dashboard {...defaultProps} />);
    const classesTab = getByText("Gerenciar Turmas");
    fireEvent.click(classesTab);

    expect(getByTestId("classes-manager")).toBeInTheDocument();
  });

  test("switches to 'Gerenciar Atividades' tab", () => {
    const { getByText, getByTestId } = render(<Dashboard {...defaultProps} />);
    const activitiesTab = getByText("Gerenciar Atividades");
    fireEvent.click(activitiesTab);

    expect(getByTestId("activities-manager")).toBeInTheDocument();
  });

  test("shows 'Visão Geral' content by default", () => {
    const { getByText } = render(<Dashboard {...defaultProps} />);
    // Check for stats
    expect(getByText("Total de Alunos")).toBeInTheDocument();
    expect(getByText("Turmas Ativas")).toBeInTheDocument();
    // Check for recent activities
    expect(getByText("Atividades Recentes")).toBeInTheDocument();
  });

  test("navigates to classes when 'Ver todas' is clicked", () => {
    const { getByText, getByTestId } = render(<Dashboard {...defaultProps} />);
    const viewAllButton = getByText("Ver todas");
    fireEvent.click(viewAllButton);

    expect(getByTestId("classes-manager")).toBeInTheDocument();
  });

  test("opens Create Activity modal when 'Nova Atividade' is clicked", () => {
    const { getByText, getByTestId } = render(<Dashboard {...defaultProps} />);
    const newActivityButton = getByText("Nova Atividade");
    fireEvent.click(newActivityButton);

    expect(getByTestId("create-activity-modal")).toBeInTheDocument();
  });
});
