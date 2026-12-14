import type { Metadata } from "next";
import AlertMessage from "@/components/alert-message";
import PageShell from "@/components/page-shell";
import { getTranslations } from "@/i18n/server";
import DietBoard from "./_components/diet-board";
import { getDietByUserId } from "./actions";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { translate } = await getTranslations();
  return { title: translate("diet.title") };
}

export default async function DietPage() {
  const { translate } = await getTranslations();
  const dietsResponse = await getDietByUserId();

  return (
    <PageShell title={translate("diet.title")}>
      {dietsResponse.status !== "success" ? (
        <AlertMessage>{dietsResponse.message}</AlertMessage>
      ) : (
        <DietBoard diets={dietsResponse.data ?? []} />
      )}
    </PageShell>
  );
}
