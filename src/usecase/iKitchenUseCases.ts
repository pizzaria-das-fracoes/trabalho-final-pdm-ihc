import type { KitchenOrder, KitchenSession, KitchenSlice } from "@/model/entities/kitchen";
export interface IKitchenUseCases {
  orders(): readonly KitchenOrder[];
  start(): KitchenSession;
  paint(state: KitchenSession, index: number, ingredient: KitchenSlice): KitchenSession;
  matches(state: KitchenSession): boolean;
  submit(state: KitchenSession): KitchenSession;
  next(state: KitchenSession): KitchenSession;
  stars(state: KitchenSession): number;
}
