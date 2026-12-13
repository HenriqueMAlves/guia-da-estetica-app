import { activeByCreation } from "@/lib/active-items";
import { DietDetail } from "@/schema/diet";
import { Food } from "@/schema/food";

export const MACROS = [
  { key: "protein", kcalPerGram: 4, colorClass: "bg-chart-protein" },
  { key: "carb", kcalPerGram: 4, colorClass: "bg-chart-carb" },
  { key: "fat", kcalPerGram: 9, colorClass: "bg-chart-fat" },
] as const;

const sum = (foods: Food[], key: "kcal" | "protein" | "carb" | "fat") =>
  foods.reduce((total, food) => total + food[key], 0);

export function getNutrition(diet: DietDetail) {
  const meals = activeByCreation(diet.meals).map((meal) => {
    const foods = activeByCreation(meal.foods);
    return { id: meal.id, name: meal.name, foods, kcal: sum(foods, "kcal") };
  });
  const foods = meals.flatMap((meal) => meal.foods);

  const macros = MACROS.map((macro) => {
    const grams = sum(foods, macro.key);
    return { ...macro, grams, energy: grams * macro.kcalPerGram };
  });
  const totalEnergy = macros.reduce((total, { energy }) => total + energy, 0);

  return {
    meals,
    kcal: sum(foods, "kcal"),
    macros: macros.map((macro) => ({
      ...macro,
      share: totalEnergy > 0 ? macro.energy / totalEnergy : 0,
    })),
  };
}
