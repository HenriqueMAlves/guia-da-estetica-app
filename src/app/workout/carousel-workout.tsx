"use client";

import {
  Card,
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
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { exercicios, folhas } from "./conts";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";

type Props = {
  nothing?: any;
};

export default function CarouselWorkout(props: Props) {
  const [modoLista, setModoLista] = useState(true);
  console.log(exercicios);

  return (
    <>
      <div className="flex pl-[5%] h-[calc(100vh-15rem)]">
        <Carousel className="h-full w-[94%] items-center">
          <CarouselContent className="h-full">
            {folhas.map((folha) => (
              <CarouselItem key={folha.id}>
                <Card className="h-[calc(100vh-15rem)] p-6 bg-(--card-contrast)">
                  <CardHeaderCarousel folha={folha} />

                  <CardContentCarousel
                    exercises={exercicios.filter(
                      (execise) => execise.workout_id === folha.id,
                    )}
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

export function CardHeaderCarousel({ folha }: { folha: any }) {
  return (
    <>
      <CardHeader>
        <div className="flex row-auto gap-2 items-center">
          <Checkbox className="rounded-full size-5" id={folha.id} />
          <CardTitle className="text-5xl">{folha.title}</CardTitle>
        </div>
        <CardDescription>
          <div className="flex line gap-5 items-center">
            <div className="text-3xl">{folha.weekday}</div>
            <div>|</div>
            <div>{folha.observation}</div>
          </div>
        </CardDescription>
      </CardHeader>
    </>
  );
}

export function CardContentCarousel({ exercises }: { exercises: any[] }) {
  return (
    <CardContent>
      <div className="grid w-full grid-cols-[auto_auto_auto_auto_auto_auto_auto_auto_1fr_auto] gap-x-3">
        {exercises.map((exercise: any) => (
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
              {exercise.restTime}
            </div>
            <OptionsLineCarousel exercise={exercise} />
          </div>
        ))}
      </div>
    </CardContent>
  );
}

export function OptionsLineCarousel({ exercise }: { exercise: any }) {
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
          <DropdownMenuItem onClick={() => console.log("editar", exercise.id)}>
            <Pencil className="mr-2 size-4" />
            Editar
          </DropdownMenuItem>
          <DropdownMenuItem
            className="text-destructive focus:text-destructive"
            onClick={() => console.log("excluir", exercise.id)}
          >
            <Trash2 className="mr-2 size-4" />
            Excluir
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
