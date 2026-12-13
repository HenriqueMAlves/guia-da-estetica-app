import DefaultHeader from "@/components/default-header";
import { Card } from "@/components/ui/card";
import { getTranslations } from "@/i18n/server";
import { logout } from "../dashboard/actions";
import DietBoard from "./_components/diet-board";
import { getDietByUserId } from "./actions";

export const instant = false;

export default async function DietPage() {
  const { translate } = await getTranslations();
  const dietsResponse = await getDietByUserId();

  return (
    <main className="flex min-h-screen flex-col space-y-6 p-6">
      <header className="flex items-center justify-between">
        <DefaultHeader
          logout={logout}
          logoutPlaceholder={translate("common.logout")}
          title={translate("diet.title")}
        />
      </header>

      {dietsResponse.status !== "success" ? (
        <Card>
          <p role="alert" className="p-6 text-sm text-destructive">
            {dietsResponse.message}
          </p>
        </Card>
      ) : (
        <DietBoard diets={dietsResponse.data ?? []} />
      )}
    </main>
  );
}
