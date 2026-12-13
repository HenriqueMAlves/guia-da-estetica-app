"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Meal } from "@/schema/meal";
import MealCard from "./meal-card";

export default function CarouselMeal({
  meals,
  selectedIds,
  onToggle,
}: {
  meals: Meal[];
  selectedIds: Set<string>;
  onToggle: (id: string, checked: boolean) => void;
}) {
  return (
    <div className="flex h-[calc(100vh-15rem)] pl-[5%]">
      <Carousel className="h-full w-[94%] items-center">
        <CarouselContent className="h-full">
          {meals.map((meal) => (
            <CarouselItem key={meal.id}>
              <MealCard
                meal={meal}
                selected={selectedIds.has(meal.id)}
                onToggle={onToggle}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
