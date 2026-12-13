"use client";

import { Fragment, useState, useTransition } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Checkbox } from "@/components/ui/checkbox";
import { useI18n } from "@/i18n/locale-provider";
import { Exercise } from "@/schema/exercise";
import { DailyWorkout } from "@/schema/workout";
import EditWorkoutDialog from "./edit-workout-dialog";
import WeekdayLabel from "./weekday-label";
import NewExerciseDialog from "../_exercise/new-exercise-dialog";
import EditExerciseDialog from "../_exercise/edit-exercise-dialog";
import { deleteExercise } from "../_exercise/actions";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";

type Selection = {
  selectedIds: Set<string>;
  onToggle: (id: string, checked: boolean) => void;
};

type Props = Selection & {
  workouts: DailyWorkout[];
};

export default function CarouselWorkout({
  workouts,
  selectedIds,
  onToggle,
}: Props) {
  return (
    <>
      <div className="flex pl-[5%] h-[calc(100vh-15rem)]">
        <Carousel className="h-full w-[94%] items-center">
          <CarouselContent className="h-full">
            {workouts.map((sheet) => (
              <CarouselItem key={sheet.id}>
                <Card className="h-[calc(100vh-15rem)] p-6 bg-(--card-contrast)">
                  <CardHeaderCarousel
                    sheet={sheet}
                    selectedIds={selectedIds}
                    onToggle={onToggle}
                  />

                  <CardContentCarousel
                    workoutId={sheet.id}
                    exercises={sheet.exercises}
                  />
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </>
  );
}

export function CardHeaderCarousel({
  sheet,
  selectedIds,
  onToggle,
}: Selection & { sheet: DailyWorkout }) {
  return (
    <>
      <CardHeader>
        <div className="flex row-auto gap-2 items-center">
          <Checkbox
            className="rounded-full size-5"
            id={sheet.id}
            checked={selectedIds.has(sheet.id)}
            onCheckedChange={(checked) => onToggle(sheet.id, checked === true)}
          />
          <CardTitle className="text-5xl">{sheet.title}</CardTitle>
        </div>
        <CardDescription>
          <div className="flex line gap-5 items-center">
            <div className="text-3xl">
              <WeekdayLabel weekday={sheet.weekday} />
            </div>
            <div>|</div>
            <div>{sheet.observation}</div>
          </div>
        </CardDescription>
        <CardAction>
          <EditWorkoutDialog workout={sheet} />
        </CardAction>
      </CardHeader>
    </>
  );
}

export function CardContentCarousel({
  workoutId,
  exercises,
}: {
  workoutId: string;
  exercises: Exercise[];
}) {
  const { translate } = useI18n();
  const [hasDeleteError, setHasDeleteError] = useState(false);
  const [isDeleting, startTransition] = useTransition();

  function handleDelete(exerciseId: string) {
    startTransition(async () => {
      const response = await deleteExercise(exerciseId);
      setHasDeleteError(response.status !== "success");
    });
  }

  const columns = [
    translate("workout.columns.name"),
    translate("workout.columns.type"),
    translate("workout.columns.sets"),
    translate("workout.columns.reps"),
    translate("workout.columns.restTime"),
    translate("workout.form.observation"),
  ];

  return (
    <>
      <CardContent className="min-h-0 flex-1 overflow-y-auto py-1">
        <div className="grid w-full grid-cols-[repeat(10,auto)_minmax(8rem,1fr)_auto] gap-x-3">
          <div className="col-span-full grid h-10 grid-cols-subgrid items-center border-b-4 border-solid border-primary px-1">
            {columns.map((column, index) => (
              <Fragment key={column}>
                {index > 0 && <div className="font-bold">|</div>}
                <div className="text-sm font-bold uppercase">{column}</div>
              </Fragment>
            ))}
          </div>
          {exercises.map((exercise) => (
            <div
              key={exercise.id}
              className="group col-span-full grid h-10 grid-cols-subgrid items-center border-b-2 border-solid border-primary px-1 hover:bg-accent"
            >
              <div className="font-bold group-hover:text-popover-foreground">
                {exercise.name}
              </div>
              <div className="font-bold group-hover:text-popover-foreground">
                |
              </div>
              <div className="font-bold text-muted-foreground group-hover:text-popover-foreground">
                {exercise.type}
              </div>
              <div className="font-bold group-hover:text-popover-foreground">
                |
              </div>
              <div className="font-bold text-muted-foreground group-hover:text-popover-foreground">
                {exercise.sets}
              </div>
              <div className="font-bold group-hover:text-popover-foreground">
                |
              </div>
              <div className="font-bold text-muted-foreground group-hover:text-popover-foreground">
                {exercise.reps}
              </div>
              <div className="font-bold group-hover:text-popover-foreground">
                |
              </div>
              <div className="font-bold text-muted-foreground group-hover:text-popover-foreground">
                {exercise.rest_time}
              </div>
              <div className="font-bold group-hover:text-popover-foreground">
                |
              </div>
              <div
                className="truncate font-bold text-muted-foreground group-hover:text-popover-foreground"
                title={exercise.observation ?? undefined}
              >
                {exercise.observation}
              </div>
              <OptionsLineCarousel
                exercise={exercise}
                disabled={isDeleting}
                onDelete={handleDelete}
              />
            </div>
          ))}
        </div>
      </CardContent>

      {hasDeleteError && (
        <p
          role="alert"
          className="px-(--card-spacing) text-sm text-destructive"
        >
          {translate("workout.deleteExercise.error")}
        </p>
      )}

      <NewExerciseDialog workoutId={workoutId} />
    </>
  );
}

export function OptionsLineCarousel({
  exercise,
  disabled,
  onDelete,
}: {
  exercise: Exercise;
  disabled: boolean;
  onDelete: (exerciseId: string) => void;
}) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="flex justify-end">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="size-8"
            aria-label="Opções"
          >
            <MoreHorizontal className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setIsEditing(true)}>
            <Pencil className="mr-2 size-4" />
            Editar
          </DropdownMenuItem>
          <DropdownMenuItem
            className="text-destructive focus:text-destructive"
            disabled={disabled}
            onClick={() => onDelete(exercise.id)}
          >
            <Trash2 className="mr-2 size-4" />
            Excluir
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditExerciseDialog
        exercise={exercise}
        open={isEditing}
        onOpenChange={setIsEditing}
      />
    </div>
  );
}
