import { resolveMapReturnRoute, withAdventureOrigin } from "@/model/entities/adventureConfig";

describe("adventureConfig", () => {
  it("resolveMapReturnRoute cobre ramos", () => {
    expect(resolveMapReturnRoute("adventure")).toBe("/adventure");
    expect(resolveMapReturnRoute(["adventure"])).toBe("/adventure");
    expect(resolveMapReturnRoute("home")).toBe("/home");
    expect(resolveMapReturnRoute(undefined)).toBe("/home");
  });

  it("withAdventureOrigin adiciona parametro", () => {
    expect(withAdventureOrigin("/lesson/x", "adventure")).toContain("origin=adventure");
    expect(withAdventureOrigin("/lesson/x?origin=home", "adventure")).toContain("origin=adventure");
  });
});