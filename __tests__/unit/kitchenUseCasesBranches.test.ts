import { KitchenUseCases } from "@/usecase/kitchenUseCases";

const k = new KitchenUseCases();

describe("KitchenUseCases branches", () => {
  it("paint ignora indice invalido e estado servido/finalizado", () => {
    const start = k.start();
    expect(k.paint(start, -1, "tomato")).toBe(start);
    expect(k.paint(start, 99, "tomato")).toBe(start);
    const served = { ...start, served: true };
    expect(k.paint(served, 0, "tomato")).toBe(served);
    const finished = { ...start, finished: true };
    expect(k.paint(finished, 0, "tomato")).toBe(finished);
  });

  it("matches e submit", () => {
    const start = k.start();
    expect(k.matches(start)).toBe(false);
    const painted = k.paint(k.paint(start, 0, "tomato"), 1, "tomato");
    const submitted = k.submit(painted);
    expect(submitted.served).toBe(false);
    expect(submitted.mistakes).toBe(1);
    const served = { ...submitted, served: true };
    expect(k.submit(served)).toBe(served);
    const finished = { ...served, finished: true };
    expect(k.submit(finished)).toBe(finished);
  });

  it("next respeita estado e estrelas", () => {
    const start = k.start();
    expect(k.next(start)).toBe(start);
    const served = { ...start, served: true };
    const next = k.next(served);
    expect(next.index).toBe(1);
    expect(next.served).toBe(false);
    const lastServed = { ...served, index: k.orders().length - 1 };
    expect(k.next(lastServed).finished).toBe(true);
    expect(k.stars({ ...start, finished: true, mistakes: 0 })).toBe(3);
    expect(k.stars({ ...start, finished: true, mistakes: 2 })).toBe(2);
    expect(k.stars({ ...start, finished: true, mistakes: 5 })).toBe(1);
    expect(k.stars(start)).toBe(0);
  });
});