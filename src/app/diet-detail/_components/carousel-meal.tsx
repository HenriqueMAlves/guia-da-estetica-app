"use client";

import CarouselNav, { CarouselSlide } from "@/components/carousel-nav";
import { Carousel, CarouselContent } from "@/components/ui/carousel";
import { useI18n } from "@/i18n/locale-provider";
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
  const { translate } = useI18n();

  return (
    <Carousel aria-label={translate("diet.detail.title")}>
      <CarouselNav
        label={translate("diet.detail.title")}
        items={meals.map(({ id, name }) => ({ id, title: name }))}
      />

      <CarouselContent className="items-start">
        {meals.map((meal, index) => (
          <CarouselSlide key={meal.id} index={index}>
            <MealCard
              meal={meal}
              selected={selectedIds.has(meal.id)}
              onToggle={onToggle}
            />
          </CarouselSlide>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
