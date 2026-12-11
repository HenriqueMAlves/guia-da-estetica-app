"use client";

import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { useState } from "react";

type Props = {
  listCarrousselText: {
    displayList: string;
    displayCarousel: string;
  };
};

export default function ButtonListCarroussel(props: Props) {
  const [modoLista, setModoLista] = useState(true);

  return (
    <>
      <Button variant="link" onClick={() => setModoLista(!modoLista)}>
        <RefreshCw className="size-4" />
        {modoLista
          ? props.listCarrousselText.displayList
          : props.listCarrousselText.displayCarousel}
      </Button>
    </>
  );
}
