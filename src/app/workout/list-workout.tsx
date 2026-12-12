"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { folhas } from "./conts";

export default function ListWorkout() {
  return (
    <div className="flex h-[calc(100vh-15rem)] flex-col overflow-y-auto px-4">
      {folhas.map((folha) => (
        <div
          key={folha.id}
          className="flex items-center gap-3 border-b-2 border-solid border-primary px-1 py-3 hover:bg-secondary-foreground"
        >
          <Checkbox className="rounded-full size-5" id={folha.id} />
          <div className="text-xl font-bold">{folha.title}</div>
          <div>|</div>
          <div className="font-bold text-muted-foreground">{folha.weekday}</div>
          <div>|</div>
          <div className="text-muted-foreground">{folha.observation}</div>
        </div>
      ))}
    </div>
  );
}
