import { fireEvent, render } from "@testing-library/react-native";
import { TRAIL_LESSONS } from "@/model/entities/curriculum";
import { AdventurePizzaNode } from "@/view/components/adventure/AdventurePizzaNode";

const lesson = TRAIL_LESSONS[0];

describe("AdventurePizzaNode", () => {
  it("renderiza estados e clique", async () => {
    const onPress = jest.fn();
    const { getByRole, rerender } = await render(
      <AdventurePizzaNode lesson={lesson} status="active" stars={2} accent="action" clusterWidth={128} onPress={onPress} />
    );
    fireEvent.press(getByRole("button"));
    expect(onPress).toHaveBeenCalled();

    await rerender(<AdventurePizzaNode lesson={lesson} status="locked" stars={0} accent="gold" clusterWidth={128} onPress={onPress} />);
    expect(getByRole("button")).toBeTruthy();

    await rerender(<AdventurePizzaNode lesson={lesson} status="completed" stars={3} accent="success" clusterWidth={128} onPress={onPress} />);
    fireEvent.press(getByRole("button"));
    expect(onPress).toHaveBeenCalledTimes(2);
  });
});