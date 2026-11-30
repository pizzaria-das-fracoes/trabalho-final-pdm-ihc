import { fireEvent, render, screen } from "@testing-library/react-native";
import { DEFAULT_PROFILE } from "@/model/entities/progress";
import WelcomeScreen from "@/view/index";
import {
  useWelcomeViewModel,
  type WelcomeActions,
  type WelcomeState
} from "@/viewmodel/useWelcomeViewModel";

jest.mock("@/viewmodel/useWelcomeViewModel", () => ({
  useWelcomeViewModel: jest.fn()
}));

const mocked = jest.mocked(useWelcomeViewModel);

const makeActions = (overrides: Partial<WelcomeActions> = {}): WelcomeActions => ({
  handleStart: jest.fn(),
  handleNavigate: jest.fn(),
  handleToggleSound: jest.fn(),
  handleBeginOnboarding: jest.fn(),
  handleDraftNameChange: jest.fn(),
  handleContinueName: jest.fn(),
  handleFinishOnboarding: jest.fn(),
  handleSkipOnboarding: jest.fn(),
  ...overrides
});

const makeState = (overrides: Partial<WelcomeState> = {}): WelcomeState => ({
  profile: { ...DEFAULT_PROFILE, onboardingCompleted: false },
  activeRoute: "/",
  error: null,
  showOnboarding: true,
  onboardingStep: 0,
  draftName: "Chef",
  ...overrides
});

describe("Onboarding", () => {
  beforeEach(() => jest.clearAllMocks());

  it("etapa 1: boas-vindas e Começar", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([makeState(), actions]);
    await render(<WelcomeScreen />);
    expect(screen.getByText("Bem-vindo à pizzaria!")).toBeTruthy();
    expect(screen.getByText("Sua aventura começa aqui.")).toBeTruthy();
    await fireEvent.press(screen.getByRole("button", { name: "Começar" }));
    expect(actions.handleBeginOnboarding).toHaveBeenCalled();
  });

  it("etapa 2: nome com padrão Chef e Continuar", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([makeState({ onboardingStep: 1 }), actions]);
    await render(<WelcomeScreen />);
    expect(screen.getByText("Qual é seu nome?")).toBeTruthy();
    expect(screen.getByLabelText("Nome do Chef")).toBeTruthy();
    await fireEvent.press(screen.getByRole("button", { name: "Continuar" }));
    expect(actions.handleContinueName).toHaveBeenCalled();
  });

  it("etapa 2: permite pular", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([makeState({ onboardingStep: 1 }), actions]);
    await render(<WelcomeScreen />);
    await fireEvent.press(screen.getByRole("button", { name: "Pular" }));
    expect(actions.handleSkipOnboarding).toHaveBeenCalled();
  });

  it("etapa 3: tutorial de pizza e Jogar", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([makeState({ onboardingStep: 2 }), actions]);
    await render(<WelcomeScreen />);
    expect(screen.getByText("Sua primeira pizza")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Jogar!" })).toBeTruthy();
  });

  it("usuario existente nao ve onboarding", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([
      makeState({ showOnboarding: false, profile: { ...DEFAULT_PROFILE, onboardingCompleted: true } }),
      actions
    ]);
    await render(<WelcomeScreen />);
    expect(screen.getByText("Entrar na Pizzaria")).toBeTruthy();
  });
});