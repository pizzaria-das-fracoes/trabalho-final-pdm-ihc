/**
 * Por que mockar os ViewModels neste teste:
 * - useShopViewModel e useProgressViewModel persistem compras e apagamento de progresso via DataSource.
 * - Com o mock controlado, testamos todos os estados visuais da Loja (Equipado/Equipar/Preço/Desabilitado
 *   por saldo insuficiente e troca de abas) e da Sala de Troféus (carregando, conquistas bloqueadas/desbloqueadas,
 *   aba de mundos e fluxo de confirmação/cancelamento de reset) sem gravar em storage real.
 */
import { FlatList } from "react-native";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { ACHIEVEMENTS, GAME_WORLDS, HAT_SHOP, RARITY_META, TITLE_SHOP, TOPPING_SHOP } from "@/model/entities/game";
import { DEFAULT_PROFILE } from "@/model/entities/progress";
import ProgressScreen from "@/view/progress";
import ShopScreen from "@/view/shop";
import {
  useProgressViewModel,
  type ProgressActions,
  type ProgressState
} from "@/viewmodel/useProgressViewModel";
import {
  useShopViewModel,
  type ShopActions,
  type ShopState
} from "@/viewmodel/useShopViewModel";

jest.mock("@/viewmodel/useShopViewModel", () => ({
  useShopViewModel: jest.fn()
}));

jest.mock("@/viewmodel/useProgressViewModel", () => ({
  useProgressViewModel: jest.fn()
}));

const mockedShopVm = jest.mocked(useShopViewModel);
const mockedProgressVm = jest.mocked(useProgressViewModel);

const makeShopMock = (
  stateOverrides: Partial<ShopState> = {},
  actionOverrides: Partial<ShopActions> = {}
): [ShopState, ShopActions] => [
  {
    profile: { ...DEFAULT_PROFILE, coins: 40, unlockedHats: ["chef", "cap"], equippedHat: "chef" },
    activeRoute: "/shop",
    tab: "hats",
    activeTitle: "Aprendiz do Forno",
    hats: HAT_SHOP,
    toppings: TOPPING_SHOP,
    titles: TITLE_SHOP,
    rarityMeta: RARITY_META,
    error: null,
    ...stateOverrides
  },
  {
    handleNavigate: jest.fn(),
    handleToggleSound: jest.fn(),
    handleSelectTab: jest.fn(),
    handleSelectHat: jest.fn(),
    handleSelectTopping: jest.fn(),
    handleSelectTitle: jest.fn(),
    ...actionOverrides
  }
];

const makeProgressMock = (
  stateOverrides: Partial<ProgressState> = {},
  actionOverrides: Partial<ProgressActions> = {}
): [ProgressState, ProgressActions] => [
  {
    profile: { ...DEFAULT_PROFILE, achievements: ["first-slice"], worldStars: { pizza: 3 } },
    attempts: [],
    loading: false,
    error: null,
    activeRoute: "/progress",
    tab: "achievements",
    confirmReset: false,
    level: 2,
    currentXp: 0,
    settingsOpen: false,
    editingName: false,
    draftName: DEFAULT_PROFILE.chefName,
    totalStars: 3,
    maxStars: 30,
    totalCorrect: 8,
    activeTitle: "Aprendiz do Forno",
    achievements: ACHIEVEMENTS,
    worlds: GAME_WORLDS,
    ...stateOverrides
  },
  {
    handleNavigate: jest.fn(),
    handleToggleSound: jest.fn(),
    handleSelectTab: jest.fn(),
    handleToggleSettings: jest.fn(),
    handleStartEditName: jest.fn(),
    handleDraftNameChange: jest.fn(),
    handleSaveName: jest.fn(),
    handleCancelEditName: jest.fn(),
    handleRequestReset: jest.fn(),
    handleCancelReset: jest.fn(),
    handleConfirmReset: jest.fn(),
    ...actionOverrides
  }
];

describe("Views Shop e Progress com ViewModel mockado", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("ShopScreen alterna abas Acessórios, Sabores e Títulos respeitando itens bloqueados e equipados", async () => {
    const [, actions] = makeShopMock();
    mockedShopVm.mockReturnValue(makeShopMock({ error: "Saldo insuficiente!" }, actions));

    const { rerender } = await render(<ShopScreen />);

    expect(screen.getByText("Saldo insuficiente!")).toBeTruthy();
    expect(screen.getAllByText("40 Q").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole("button", { name: "Equipado" }).props.accessibilityState).toEqual({
      disabled: true
    });

    await fireEvent.press(screen.getByRole("button", { name: "Equipar" }));
    expect(actions.handleSelectHat).toHaveBeenCalledWith("cap");

    const crownButton = screen.getByRole("button", { name: "100 Q" });
    expect(crownButton.props.accessibilityState).toEqual({ disabled: true });

    await fireEvent.press(screen.getByRole("tab", { name: "Sabores" }));
    expect(actions.handleSelectTab).toHaveBeenCalledWith("toppings");

    mockedShopVm.mockReturnValue(
      makeShopMock({ tab: "toppings", profile: { ...DEFAULT_PROFILE, coins: 100 } }, actions)
    );
    await rerender(<ShopScreen />);
    expect(screen.getByText("Em uso")).toBeTruthy();
    await fireEvent.press(screen.getByRole("button", { name: "40 Q" }));
    expect(actions.handleSelectTopping).toHaveBeenCalledWith("mushroom");

    mockedShopVm.mockReturnValue(
      makeShopMock({ tab: "titles", profile: { ...DEFAULT_PROFILE, coins: 100 } }, actions)
    );
    await rerender(<ShopScreen />);
    expect(screen.getByText("Ativo")).toBeTruthy();
    await fireEvent.press(screen.getByRole("button", { name: "25 Q" }));
    expect(actions.handleSelectTitle).toHaveBeenCalledWith("velocista");
  });

  it("ProgressScreen exibe métricas e controla confirmação de reset nas configurações", async () => {
    const [, actions] = makeProgressMock();
    mockedProgressVm.mockReturnValue(makeProgressMock({ loading: true, settingsOpen: true }, actions));

    const { rerender } = await render(<ProgressScreen />);
    expect(screen.getByText("...")).toBeTruthy();
    expect(screen.getAllByLabelText("Conquista desbloqueada").length).toBeGreaterThanOrEqual(1);

    await fireEvent.press(screen.getByRole("button", { name: "Zerar progresso" }));
    expect(actions.handleRequestReset).toHaveBeenCalledTimes(1);

    mockedProgressVm.mockReturnValue(
      makeProgressMock({ loading: false, settingsOpen: true, confirmReset: true, error: "Erro" }, actions)
    );
    await rerender(<ProgressScreen />);

    expect(screen.getByLabelText("8 acertos")).toBeTruthy();
    expect(screen.getByText("Conquistas (1 de 6)")).toBeTruthy();

    await fireEvent.press(screen.getByRole("button", { name: "Confirmar" }));
    expect(actions.handleConfirmReset).toHaveBeenCalledTimes(1);

    await fireEvent.press(screen.getByRole("button", { name: "Cancelar" }));
    expect(actions.handleCancelReset).toHaveBeenCalledTimes(1);
  });

  it("ProgressScreen abre configurações e alterna o som do jogo", async () => {
    const [, actions] = makeProgressMock();
    mockedProgressVm.mockReturnValue(makeProgressMock({ settingsOpen: true }, actions));

    await render(<ProgressScreen />);

    await fireEvent.press(screen.getByRole("button", { name: "Configurações" }));
    expect(actions.handleToggleSettings).toHaveBeenCalledTimes(1);

    await fireEvent.press(screen.getByRole("button", { name: "Desligar sons do jogo" }));
    expect(actions.handleToggleSound).toHaveBeenCalledTimes(1);

    await fireEvent.press(screen.getByRole("button", { name: "Fechar configurações" }));
    expect(actions.handleToggleSettings).toHaveBeenCalledTimes(2);
  });

  it("ProgressScreen abre a política de privacidade nas configurações", async () => {
    const [, actions] = makeProgressMock();
    mockedProgressVm.mockReturnValue(makeProgressMock({ settingsOpen: true }, actions));

    await render(<ProgressScreen />);
    await fireEvent.press(screen.getByRole("button", { name: "Abrir Política de Privacidade" }));

    expect(actions.handleNavigate).toHaveBeenCalledWith("/privacy-policy");
  });

  it("ProgressScreen personaliza itens no proprio Perfil", async () => {
    const [, progressActions] = makeProgressMock();
    mockedProgressVm.mockReturnValue(makeProgressMock({}, progressActions));
    const [, shopActions] = makeShopMock();
    mockedShopVm.mockReturnValue(makeShopMock({}, shopActions));

    const { rerender } = await render(<ProgressScreen />);

    expect(screen.getByText("Personalização")).toBeTruthy();
    await fireEvent.press(screen.getByRole("button", { name: "Chapéu de Chef" }));
    expect(shopActions.handleSelectHat).toHaveBeenCalledWith("chef");

    await fireEvent.press(screen.getByRole("tab", { name: "Sabores" }));
    expect(shopActions.handleSelectTab).toHaveBeenCalledWith("toppings");
    mockedShopVm.mockReturnValue(makeShopMock({ tab: "toppings" }, shopActions));
    await rerender(<ProgressScreen />);
    await fireEvent.press(screen.getByRole("button", { name: "Pepperoni Clássico" }));
    expect(shopActions.handleSelectTopping).toHaveBeenCalledWith("pepperoni");

    mockedShopVm.mockReturnValue(makeShopMock({ tab: "titles" }, shopActions));
    await rerender(<ProgressScreen />);
    await fireEvent.press(screen.getByRole("button", { name: "Aprendiz do Forno" }));
    expect(shopActions.handleSelectTitle).toHaveBeenCalledWith("aprendiz");
  });

  it("ProgressScreen nao exibe botoes redundantes Oficina e Bancada", async () => {
    const [, progressActions] = makeProgressMock();
    mockedProgressVm.mockReturnValue(makeProgressMock({}, progressActions));
    const [, shopActions] = makeShopMock();
    mockedShopVm.mockReturnValue(makeShopMock({}, shopActions));

    await render(<ProgressScreen />);

    expect(screen.queryByRole("button", { name: "Oficina" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Bancada" })).toBeNull();
    expect(screen.getByText("Personalização")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Como jogar?" })).toBeTruthy();
  });

  it("ProgressScreen tolera dados legados de worldStars", async () => {
    const [, progressActions] = makeProgressMock();
    mockedProgressVm.mockReturnValue(
      makeProgressMock(
        { profile: { ...DEFAULT_PROFILE, worldStars: [] as never } },
        progressActions
      )
    );
    const [, shopActions] = makeShopMock();
    mockedShopVm.mockReturnValue(makeShopMock({}, shopActions));

    await render(<ProgressScreen />);

    expect(screen.getByText("Conquistas (0 de 6)")).toBeTruthy();
    expect(screen.queryByText("3/3 ★ →")).toBeNull();
  });

});
