"use client";

import {
  ComponentProps,
  useCallback,
  useEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CarouselItem, useCarousel } from "@/components/ui/carousel";
import { useI18n } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";

function useSelectedSlide() {
  const { api } = useCarousel();
  const subscribe = useCallback(
    (onChange: () => void) => {
      api?.on("select", onChange).on("reInit", onChange);
      return () => {
        api?.off("select", onChange).off("reInit", onChange);
      };
    },
    [api],
  );

  return useSyncExternalStore(
    subscribe,
    () => api?.selectedScrollSnap() ?? 0,
    () => 0,
  );
}

type Props = {
  label: string;
  items: { id: string; title: string; hint?: string }[];
};

export default function CarouselNav({ label, items }: Props) {
  const { api, scrollPrev, scrollNext, canScrollPrev, canScrollNext } =
    useCarousel();
  const { translate } = useI18n();
  const selected = useSelectedSlide();
  const listRef = useRef<HTMLDivElement>(null);

  // Mantém o item atual visível ao trocar de card pelas setas ou arrastando
  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[selected] as HTMLElement | undefined;
    if (!list || !item) return;
    list.scrollTo({
      left: item.offsetLeft - (list.clientWidth - item.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [selected]);

  return (
    <div className="mb-4 flex items-center gap-2">
      <div
        ref={listRef}
        role="group"
        aria-label={label}
        className="relative flex min-w-0 flex-1 [scrollbar-width:none] gap-2 overflow-x-auto py-1"
      >
        {items.map(({ id, title, hint }, index) => (
          <button
            key={id}
            type="button"
            aria-current={index === selected || undefined}
            onClick={() => api?.scrollTo(index)}
            className={cn(
              "max-w-48 shrink-0 rounded-lg border bg-card px-3 py-1.5 text-left text-sm transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
              index === selected &&
                "border-brand bg-brand/15 font-semibold hover:bg-brand/15",
            )}
          >
            {hint && (
              <span className="block text-xs font-normal text-muted-foreground">
                {hint}
              </span>
            )}
            <span className="block truncate">{title}</span>
          </button>
        ))}
      </div>

      <div className="flex shrink-0 gap-1">
        <Button
          variant="outline"
          size="icon"
          aria-label={translate("common.previous")}
          disabled={!canScrollPrev}
          onClick={scrollPrev}
        >
          <ChevronLeft className="size-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label={translate("common.next")}
          disabled={!canScrollNext}
          onClick={scrollNext}
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}

// inert: sem isso o Tab entraria nos cards que estão fora da tela
export function CarouselSlide({
  index,
  className,
  ...props
}: ComponentProps<typeof CarouselItem> & { index: number }) {
  const selected = useSelectedSlide();

  return (
    <CarouselItem
      inert={index !== selected}
      className={cn("py-px pr-px pl-[17px]", className)}
      {...props}
    />
  );
}
