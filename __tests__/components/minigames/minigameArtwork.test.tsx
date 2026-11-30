import { render } from "@testing-library/react-native";
import type { MinigameId } from "@/model/entities/game";
import {
  MemoryDifficultyArtwork,
  MinigameArtwork,
  PadlockIcon,
  TrailNodeIcon
} from "@/view/components/minigameArtwork";

const kinds: MinigameId[] = [
  "pizza",
  "compare",
  "equivalent",
  "memory",
  "decimal",
  "quantity",
  "monster",
  "kitchen",
  "boss",
  "sequence",
  "arcade"
];

describe("minigameArtwork", () => {
  it("renderiza todas as artes de minigame", async () => {
    for (const kind of kinds) {
      const { toJSON } = await render(<MinigameArtwork kind={kind} size={64} />);
      expect(toJSON()).toBeTruthy();
    }
  });

  it("renderiza arte de dificuldade da memoria", async () => {
    for (const difficulty of ["facil", "medio", "dificil", "especial"] as const) {
      const { toJSON } = await render(<MemoryDifficultyArtwork difficulty={difficulty} size={48} />);
      expect(toJSON()).toBeTruthy();
    }
  });

  it("renderiza cadeado e icone de trilha", async () => {
    const a = await render(<PadlockIcon size={14} />);
    expect(a.toJSON()).toBeTruthy();
    const b = await render(<TrailNodeIcon kind="pizza" locked size={32} />);
    expect(b.toJSON()).toBeTruthy();
  });
});