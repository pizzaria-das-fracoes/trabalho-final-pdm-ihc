import type { IngredientId } from "@/model/entities/progress";

export type KitchenOrder = { id: string; customer: string; parts: number; targets: { ingredient: IngredientId; count: number }[] };
export type KitchenSlice = IngredientId | null;
export type KitchenSession = { index: number; slices: KitchenSlice[]; mistakes: number; served: boolean; finished: boolean };
