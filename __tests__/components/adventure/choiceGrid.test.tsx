import { fireEvent, render } from "@testing-library/react-native";
import { AdventureChoiceGrid } from "@/view/components/adventure/AdventureChoiceGrid";
import { theme } from "@/view/theme";

describe("AdventureChoiceGrid", () => {
  it("renderiza alternativas, selecao, erro e clique", async () => {
    const onSelect = jest.fn();
    const { getByLabelText, rerender } = await render(
      <AdventureChoiceGrid options={["1/2", "1/3"]} selected="1/2" wrongAttempts={["1/3"]} onSelect={onSelect} />
    );
    expect(getByLabelText("Alternativa A: 1/2")).toBeTruthy();
    fireEvent.press(getByLabelText("Alternativa A: 1/2"));
    expect(onSelect).toHaveBeenCalledWith("1/2");
    await rerender(<AdventureChoiceGrid options={["1/2"]} selected="1/2" wrongAttempts={[]} correct disabled onSelect={onSelect} />);
    expect(getByLabelText("Alternativa A: 1/2")).toHaveStyle({ backgroundColor: theme.color.successSoft });
  });
});
