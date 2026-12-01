import type { KitchenOrder, KitchenSession, KitchenSlice } from "@/model/entities/kitchen";
import type { IKitchenUseCases } from "@/usecase/iKitchenUseCases";
const orders: readonly KitchenOrder[] = [
  { id: "kitchen-1", customer: "Léo", parts: 4, targets: [{ ingredient: "tomato", count: 2 }, { ingredient: "cheese", count: 1 }] },
  { id: "kitchen-2", customer: "Bia", parts: 6, targets: [{ ingredient: "olive", count: 2 }, { ingredient: "pepperoni", count: 3 }] },
  { id: "kitchen-3", customer: "Duda", parts: 8, targets: [{ ingredient: "mushroom", count: 2 }, { ingredient: "tomato", count: 3 }, { ingredient: "cheese", count: 3 }] },
  { id: "kitchen-4", customer: "Rafa", parts: 4, targets: [{ ingredient: "olive", count: 1 }, { ingredient: "pepperoni", count: 2 }] },
  { id: "kitchen-5", customer: "Lia", parts: 6, targets: [{ ingredient: "cheese", count: 3 }, { ingredient: "mushroom", count: 2 }] }
];
export class KitchenUseCases implements IKitchenUseCases {
  orders() { return orders; }
  start(): KitchenSession { return { index: 0, slices: Array<KitchenSlice>(orders[0].parts).fill(null), mistakes: 0, served: false, finished: false }; }
  paint(state: KitchenSession, index: number, ingredient: KitchenSlice): KitchenSession {
    if (state.served || state.finished || !Number.isInteger(index) || index < 0 || index >= state.slices.length) return state;
    return { ...state, slices: state.slices.map((value, i) => i === index ? ingredient : value) };
  }
  matches(state: KitchenSession): boolean {
    const order = orders[state.index];
    if (!order || state.slices.length !== order.parts) return false;
    return order.targets.every(target => state.slices.filter(slice => slice === target.ingredient).length === target.count) &&
      state.slices.filter(slice => slice !== null).length === order.targets.reduce((sum, target) => sum + target.count, 0);
  }
  submit(state: KitchenSession): KitchenSession {
    if (state.served || state.finished) return state;
    return this.matches(state) ? { ...state, served: true } : { ...state, mistakes: state.mistakes + 1 };
  }
  next(state: KitchenSession): KitchenSession {
    if (!state.served || state.finished) return state;
    if (state.index === orders.length - 1) return { ...state, finished: true };
    const index = state.index + 1;
    return { ...state, index, served: false, slices: Array<KitchenSlice>(orders[index].parts).fill(null) };
  }
  stars(state: KitchenSession): number { return !state.finished ? 0 : state.mistakes === 0 ? 3 : state.mistakes <= 2 ? 2 : 1; }
}
