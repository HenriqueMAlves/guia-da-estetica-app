"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const interval = setInterval(onChange, 60_000);
  return () => clearInterval(interval);
}

// Nulo no servidor: o dia depende do fuso do navegador
export function useToday(): Date | null {
  const day = useSyncExternalStore(
    subscribe,
    () => new Date().toDateString(),
    () => null,
  );

  return day ? new Date(day) : null;
}
