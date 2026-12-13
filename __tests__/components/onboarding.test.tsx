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
  handleSkipName: jest.fn(),
  handleTutorialSlice: jest.fn(),
  handleConfirmTutorialPizza: jest.fn(),
  handleTutorialMemoryFlip: jest.fn(),
  handleNextTutorial: jest.fn(),
  handleBackStep: jest.fn(),
  handleSkipTutorial: jest.fn(),
  handleFinishOnboarding: jest.fn(),
  ...overrides
});

const makeState = (overrides: Partial<WelcomeState> = {}): WelcomeState => ({
  profile: { ...DEFAULT_PROFILE, onboardingCompleted: false },
  activeRoute: "/",
  error: null,
  showOnboarding: true,
  onboardingStep: 0,
  draftName: "Chef",
  loading: false,
  tutorialSlices: [],
  tutorialPizzaConfirmed: false,
  tutorialPizzaHint: 0,
  tutorialPizzaMessage: "Toque na fatia indicada!",
  tutorialMemoryCards: [],
  tutorialMemoryFlipped: [],
  tutorialMemoryMatched: [],
  tutorialMemoryLocked: false,
  tutorialMemoryMessage: "Encontre os pares!",
  tutorialMode: false,
  ...overrides
});

describe("Onboarding", () => {
  beforeEach(() => jest.clearAllMocks());

  it("etapa 1: boas-vindas e Começar", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([makeState(), actions]);
    await render(<WelcomeScreen />);
    expect(screen.getByText("Bem-vindo, chef!")).toBeTruthy();
    expect(screen.getByText("Sua aventura começa aqui!")).toBeTruthy();
    await fireEvent.press(screen.getByRole("button", { name: "Começar" }));
    expect(actions.handleBeginOnboarding).toHaveBeenCalled();
  });

  it("etapa 2: nome com padrão Chef e Continuar", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([makeState({ onboardingStep: 1 }), actions]);
    await render(<WelcomeScreen />);
    expect(screen.getByText("Seu nome, chef?")).toBeTruthy();
    expect(screen.getByLabelText("Nome do Chef")).toBeTruthy();
    await fireEvent.press(screen.getByRole("button", { name: "Continuar" }));
    expect(actions.handleContinueName).toHaveBeenCalled();
  });

  it("etapa 2: pular nome usa padrao e avanca", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([makeState({ onboardingStep: 1 }), actions]);
    await render(<WelcomeScreen />);
    await fireEvent.press(screen.getByRole("button", { name: "Pular" }));
    expect(actions.handleSkipName).toHaveBeenCalled();
  });

  it("tutorial: pular sem concluir", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([makeState({ onboardingStep: 2, tutorialMode: true }), actions]);
    await render(<WelcomeScreen />);
    await fireEvent.press(screen.getByRole("button", { name: "Pular" }));
    expect(actions.handleSkipTutorial).toHaveBeenCalled();
    expect(actions.handleFinishOnboarding).not.toHaveBeenCalled();
  });

  it("etapa 3: tutorial do mapa", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([makeState({ onboardingStep: 2 }), actions]);
    await render(<WelcomeScreen />);
    expect(screen.getByText("Explore a pizzaria!")).toBeTruthy();
    expect(screen.getByText("Conheça a pizzaria!")).toBeTruthy();
    await fireEvent.press(screen.getByRole("button", { name: "Próximo" }));
    expect(actions.handleNextTutorial).toHaveBeenCalled();
  });

  it("etapa 7: comecar a jogar", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([makeState({ onboardingStep: 6, profile: { ...DEFAULT_PROFILE, chefName: "Ana" } }), actions]);
    await render(<WelcomeScreen />);
    expect(screen.getByText("Tudo pronto, Ana!")).toBeTruthy();
    await fireEvent.press(screen.getByRole("button", { name: "Vamos jogar!" }));
    expect(actions.handleFinishOnboarding).toHaveBeenCalled();
  });

  it("usuario existente nao ve onboarding", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([
      makeState({ showOnboarding: false, profile: { ...DEFAULT_PROFILE, onboardingCompleted: true } }),
      actions
    ]);
    await render(<WelcomeScreen />);
    expect(screen.getByText("Carregando...")).toBeTruthy();
  });

  it("etapa 2: voltar", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([makeState({ onboardingStep: 1 }), actions]);
    await render(<WelcomeScreen />);
    await fireEvent.press(screen.getByRole("button", { name: "Voltar" }));
    expect(actions.handleBackStep).toHaveBeenCalled();
  });

  it("tutorial: proximo", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([makeState({ onboardingStep: 2, tutorialMode: true }), actions]);
    await render(<WelcomeScreen />);
    await fireEvent.press(screen.getByRole("button", { name: "Próximo" }));
    expect(actions.handleNextTutorial).toHaveBeenCalled();
  });

  it("fracao sem selecao desabilita Conferir", async () => {
    mocked.mockReturnValue([makeState({ onboardingStep: 3 }), makeActions()]);
    await render(<WelcomeScreen />);
    expect(screen.getByRole("button", { name: "Conferir" })).toBeDisabled();
  });

  it("fracao selecionada permite conferir", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([
      makeState({ onboardingStep: 3, tutorialSlices: [0] }),
      actions
    ]);
    await render(<WelcomeScreen />);
    await fireEvent.press(screen.getByRole("button", { name: "Conferir" }));
    expect(actions.handleConfirmTutorialPizza).toHaveBeenCalled();
  });

  it("memoria incompleta desabilita Proximo", async () => {
    mocked.mockReturnValue([makeState({ onboardingStep: 4 }), makeActions()]);
    await render(<WelcomeScreen />);
    expect(screen.getByRole("button", { name: "Próximo" })).toBeDisabled();
  });

  it("memoria completa permite avancar", async () => {
    const actions = makeActions();
    mocked.mockReturnValue([
      makeState({
        onboardingStep: 4,
        tutorialMemoryMatched: ["half", "third"]
      }),
      actions
    ]);
    await render(<WelcomeScreen />);
    await fireEvent.press(screen.getByRole("button", { name: "Próximo" }));
    expect(actions.handleNextTutorial).toHaveBeenCalled();
  });

});
