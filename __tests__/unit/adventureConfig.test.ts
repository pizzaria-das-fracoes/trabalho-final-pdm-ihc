import { withAdventureOrigin } from "@/model/entities/adventureConfig";

describe("adventureConfig", () => {
  it("withAdventureOrigin adiciona parametro", () => {
    expect(withAdventureOrigin("/lesson/x", "adventure")).toContain("origin=adventure");
    expect(withAdventureOrigin("/lesson/x?origin=home", "adventure")).toContain("origin=adventure");
  });
});