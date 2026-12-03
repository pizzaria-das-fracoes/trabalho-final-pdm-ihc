import { fireEvent, render, screen } from "@testing-library/react-native";
import { privacyPolicyContent } from "@/model/entities/privacyPolicy";
import PrivacyPolicyScreen from "@/view/privacy-policy";
import {
  usePrivacyPolicyViewModel,
  type PrivacyPolicyActions,
  type PrivacyPolicyState
} from "@/viewmodel/usePrivacyPolicyViewModel";

jest.mock("@/viewmodel/usePrivacyPolicyViewModel", () => ({
  usePrivacyPolicyViewModel: jest.fn()
}));

const mockedViewModel = jest.mocked(usePrivacyPolicyViewModel);

describe("PrivacyPolicyScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renderiza a política offline, inclusive contato e data de atualização", async () => {
    const state: PrivacyPolicyState = {
      appName: privacyPolicyContent.appName,
      appVersion: privacyPolicyContent.appVersion,
      updatedAt: privacyPolicyContent.updatedAt,
      contactEmail: privacyPolicyContent.contactEmail,
      sections: privacyPolicyContent.sections
    };
    const actions: PrivacyPolicyActions = { handleBack: jest.fn() };
    mockedViewModel.mockReturnValue([state, actions]);

    await render(<PrivacyPolicyScreen />);

    expect(screen.getByRole("header", { name: "Política de Privacidade" })).toBeTruthy();
    expect(screen.getByText("Identificação do aplicativo e dos responsáveis")).toBeTruthy();
    expect(screen.getByText(`Atualizada em ${privacyPolicyContent.updatedAt}`)).toBeTruthy();

    await fireEvent.scroll(screen.getByTestId("privacy-policy-sections"), {
      nativeEvent: {
        contentOffset: { y: 5000 },
        contentSize: { height: 5000, width: 350 },
        layoutMeasurement: { height: 500, width: 350 }
      }
    });
    expect(await screen.findByText(privacyPolicyContent.contactEmail)).toBeTruthy();
  });

  it("retorna ao Perfil pelo botão acessível", async () => {
    const actions: PrivacyPolicyActions = { handleBack: jest.fn() };
    mockedViewModel.mockReturnValue([
      {
        appName: privacyPolicyContent.appName,
        appVersion: privacyPolicyContent.appVersion,
        updatedAt: privacyPolicyContent.updatedAt,
        contactEmail: privacyPolicyContent.contactEmail,
        sections: privacyPolicyContent.sections
      },
      actions
    ]);

    await render(<PrivacyPolicyScreen />);
    await fireEvent.press(screen.getByRole("button", { name: "Voltar às configurações" }));

    expect(actions.handleBack).toHaveBeenCalledTimes(1);
  });
});
