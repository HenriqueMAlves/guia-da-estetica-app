import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AlertMessage from "@/components/alert-message";
import PageShell from "@/components/page-shell";
import { getTranslations } from "@/i18n/server";
import MealBoard from "./_components/meal-board";
import { getDietDetail } from "./actions";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { translate } = await getTranslations();
  return { title: translate("diet.detail.title") };
}

export default async function DietDetailPage({
  searchParams,
}: {
  searchParams: Promise<{ dietId?: string }>;
}) {
  const { dietId } = await searchParams;
  if (!dietId) redirect("/diet");

  const { translate } = await getTranslations();
  const dietResponse = await getDietDetail(dietId);
  const diet = dietResponse.data;

  if (dietResponse.status === "success" && !diet) redirect("/diet");

  return (
    <PageShell
      title={diet?.title ?? translate("diet.detail.title")}
      back={{ href: "/diet", label: translate("diet.detail.back") }}
    >
      {diet ? (
        <MealBoard dietId={diet.id} meals={diet.meals} />
      ) : (
        <AlertMessage>{dietResponse.message}</AlertMessage>
      )}
    </PageShell>
  );
}
