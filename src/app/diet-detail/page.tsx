import { redirect } from "next/navigation";
import DefaultHeader from "@/components/default-header";
import { Card } from "@/components/ui/card";
import { getTranslations } from "@/i18n/server";
import { logout } from "../dashboard/actions";
import MealBoard from "./_components/meal-board";
import { getDietDetail } from "./actions";

export const instant = false;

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
    <main className="flex min-h-screen flex-col space-y-6 p-6">
      <header className="flex items-center justify-between">
        <DefaultHeader
          logout={logout}
          logoutPlaceholder={translate("common.logout")}
          title={diet?.title ?? translate("diet.detail.title")}
        />
      </header>

      {diet ? (
        <MealBoard dietId={diet.id} meals={diet.meals} />
      ) : (
        <Card>
          <p role="alert" className="p-6 text-sm text-destructive">
            {dietResponse.message}
          </p>
        </Card>
      )}
    </main>
  );
}
