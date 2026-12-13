/**
 * Por que mockar os ViewModels neste teste:
 * - useShopViewModel e useProgressViewModel persistem compras e apagamento de progresso via DataSource.
 * - Com o mock controlado, testamos todos os estados visuais da Loja (Equipado/Equipar/Preço/Desabilitado
 *   por saldo insuficiente e troca de abas) e da Sala de Troféus (carregando, conquistas bloqueadas/desbloqueadas,
 *   aba de mundos e fluxo de confirmação/cancelamento de reset) sem gravar em storage real.
 */
import { FlatList } from "react-native";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { ACHIEVEMENTS, GAME_WORLDS, HAT_SHOP, RARITY_META, PROGRESS_TITLES, TOPPING_SHOP } from "@/model/entities/game";
import { DEFAULT_PROFILE } from "@/model/entities/progress";
import SettingsScreen from "@/view/settings";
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
    titles: PROGRESS_TITLES,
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
    remainingXp: 100,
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
    handleCloseSettings: jest.fn(),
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
    expect(screen.getAllByLabelText("40 queijos").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole("button", { name: "Equipado" }).props.accessibilityState).toEqual({
      disabled: true
    });

    await fireEvent.press(screen.getByRole("button", { name: "Equipar" }));
    expect(actions.handleSelectHat).toHaveBeenCalledWith("cap");

    const crownButton = screen.getByRole("button", { name: "550 Q" });
    expect(crownButton.props.accessibilityState).toEqual({ disabled: true });

    await fireEvent.press(screen.getByRole("tab", { name: "Sabores" }));
    expect(actions.handleSelectTab).toHaveBeenCalledWith("toppings");

    mockedShopVm.mockReturnValue(
      makeShopMock({ tab: "toppings", profile: { ...DEFAULT_PROFILE, coins: 200 } }, actions)
    );
    await rerender(<ShopScreen />);
    expect(screen.getByText("Em uso")).toBeTruthy();
    await fireEvent.press(screen.getByRole("button", { name: "160 Q" }));
    expect(actions.handleSelectTopping).toHaveBeenCalledWith("mushroom");

    mockedShopVm.mockReturnValue(
      makeShopMock({ tab: "titles", profile: { ...DEFAULT_PROFILE, coins: 100 } }, actions)
    );
    await rerender(<ShopScreen />);
    expect(screen.getByText("Nível 6")).toBeTruthy();
    expect(screen.getByText("Aventura com 3 estrelas por fase")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "25 Q" })).toBeNull();
  });

  it("ProgressScreen mostra nível, XP e conquistas e abre Configurações", async () => {
    const [, actions] = makeProgressMock();
    mockedProgressVm.mockReturnValue(makeProgressMock({ activeTitle: "Chef da Casa", currentXp: 73, remainingXp: 27 }, actions));
    const { rerender } = await render(<ProgressScreen />);

    expect(screen.queryByText("8 acertos")).toBeNull();
    expect(screen.queryByRole("tab", { name: /Conquistas/ })).toBeNull();
    expect(screen.getByRole("header", { name: "Suas conquistas" })).toBeTruthy();
    expect(screen.getByText("Conquistada")).toBeTruthy();
    expect(screen.getAllByText("Bloqueada").length).toBeGreaterThan(0);
    expect(screen.queryByRole("button", { name: "Zerar progresso" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Política de Privacidade" })).toBeNull();
    await fireEvent.press(screen.getByRole("button", { name: "Configurações" }));
    expect(actions.handleNavigate).toHaveBeenCalledWith("/settings");
    expect(screen.queryByRole("button", { name: "Personalizar avatar" })).toBeNull();
    expect(screen.getByText("Chef da Casa")).toBeTruthy();
    expect(screen.queryByText("3 de 30 estrelas")).toBeNull();
    expect(screen.getByRole("header", { name: "Seu progresso" })).toBeTruthy();
    expect(screen.getByText("Nível 2")).toBeTruthy();
    expect(screen.getByText("Próximo: 3")).toBeTruthy();
    expect(screen.getByText("73/100 XP")).toBeTruthy();
    expect(screen.getByText("Faltam 27 XP")).toBeTruthy();
    expect(screen.queryByText("Sua classificação")).toBeNull();
    expect(screen.getByRole("progressbar", { name: "Experiência" }).props.accessibilityValue).toEqual({
      min: 0,
      max: 100,
      now: 73
    });
    const lockedMedals = screen.getAllByText("Bloqueada").length;
    const unlockedMedals = screen.getAllByText("Conquistada").length;
    expect(screen.queryAllByTestId("FeColorMatrix", { includeHiddenElements: true })).toHaveLength(0);
    expect(lockedMedals).toBeGreaterThan(0);
    mockedProgressVm.mockReturnValue(makeProgressMock({
      profile: { ...DEFAULT_PROFILE, achievements: ["first-slice", "combo-3"] }
    }, actions));
    await rerender(<ProgressScreen />);
    expect(screen.getAllByText("Bloqueada")).toHaveLength(lockedMedals - 1);
    expect(screen.getAllByText("Conquistada")).toHaveLength(unlockedMedals + 1);
    expect(screen.queryAllByTestId("FeColorMatrix", { includeHiddenElements: true })).toHaveLength(0);
  });

  it("SettingsScreen controla a confirmação de reset", async () => {
    const [, actions] = makeProgressMock();
    mockedProgressVm.mockReturnValue(makeProgressMock({}, actions));
    const { rerender } = await render(<SettingsScreen />);

    expect(screen.getByRole("header", { name: "Configurações" })).toBeTruthy();
    expect(screen.queryByText("Personalização")).toBeNull();
    await fireEvent.press(screen.getByRole("button", { name: "Zerar progresso" }));
    expect(actions.handleRequestReset).toHaveBeenCalledTimes(1);

    mockedProgressVm.mockReturnValue(makeProgressMock({ confirmReset: true }, actions));
    await rerender(<SettingsScreen />);
    await fireEvent.press(screen.getByRole("button", { name: "Confirmar" }));
    expect(actions.handleConfirmReset).toHaveBeenCalledTimes(1);
    await fireEvent.press(screen.getByRole("button", { name: "Cancelar" }));
    expect(actions.handleCancelReset).toHaveBeenCalledTimes(1);
  });

  it("SettingsScreen abre a política, alterna o som e volta ao Perfil", async () => {
    const [, actions] = makeProgressMock();
    mockedProgressVm.mockReturnValue(makeProgressMock({}, actions));
    await render(<SettingsScreen />);

    await fireEvent.press(screen.getByRole("button", { name: "Política de Privacidade" }));
    expect(actions.handleNavigate).toHaveBeenCalledWith("/privacy-policy");
    await fireEvent.press(screen.getByRole("button", { name: "Desligar sons do jogo" }));
    expect(actions.handleToggleSound).toHaveBeenCalledTimes(1);
    await fireEvent.press(screen.getByRole("button", { name: "Voltar ao Perfil" }));
    expect(actions.handleCloseSettings).toHaveBeenCalledTimes(1);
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
    expect(screen.getByText("Nível 1")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Aprendiz do Forno" })).toBeNull();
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

    expect(screen.getByRole("header", { name: "Suas conquistas" })).toBeTruthy();
    expect(screen.queryByText("3/3 ★ →")).toBeNull();
  });

});
