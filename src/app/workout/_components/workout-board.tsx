"use client";

import { ReactNode, useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DailyWorkout } from "@/schema/workout";
import { deleteWorkoutList } from "../actions";
import CarouselWorkout from "./carousel-workout";
import ListWorkout from "./list-workout";

type Props = {
  workouts: DailyWorkout[];
  isCarousel: boolean;
  deleteLabel: string;
  toolbar: ReactNode;
};

export default function WorkoutBoard({
  workouts,
  isCarousel,
  deleteLabel,
  toolbar,
}: Props) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string>();
  const [isPending, startTransition] = useTransition();

  function toggleSelected(id: string, checked: boolean) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  function handleDelete() {
    startTransition(async () => {
      const response = await deleteWorkoutList([...selectedIds]);
      setSelectedIds(new Set());
      setError(response.status === "success" ? undefined : response.message);
    });
  }

  const selection = { selectedIds, onToggle: toggleSelected };

  return (
    <>
      <Card>
        <div className="flex gap-2 pl-2 overflow-x-auto">
          {toolbar}
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={selectedIds.size === 0 || isPending}
          >
            <Trash2 className="size-4" />
            {deleteLabel}
          </Button>
        </div>
        {error && (
          <p role="alert" className="px-4 text-sm text-destructive">
            {error}
          </p>
        )}
      </Card>

      <Card className="flex-1">
        <div className="flex-1">
          {isCarousel ? (
            <CarouselWorkout workouts={workouts} {...selection} />
          ) : (
            <ListWorkout workouts={workouts} {...selection} />
          )}
        </div>
      </Card>
    </>
  );
}
