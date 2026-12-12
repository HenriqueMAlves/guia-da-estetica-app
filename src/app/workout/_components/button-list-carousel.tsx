"use client";

import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Props = {
  listCarouselText: {
    displayList: string;
    displayCarousel: string;
  };
};

export default function ButtonListCarousel(props: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const viewMode = useSearchParams().get("view") !== "list"; // true = carousel

  return (
    <Button
      variant="link"
      onClick={() =>
        router.push(`${pathname}?view=${viewMode ? "list" : "carousel"}`)
      }
    >
      <RefreshCw className="size-4" />
      {viewMode
        ? props.listCarouselText.displayList
        : props.listCarouselText.displayCarousel}
    </Button>
  );
}
