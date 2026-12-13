import DefaultHeader from "@/components/default-header";
import { getTranslations } from "@/i18n/server";
import { logout } from "../../dashboard/actions";

export const instant = false;

// TODO: exibir as refeições e os alimentos da dieta (params.dietId)
export default async function DietDetailPage() {
  const { translate } = await getTranslations();

  return (
    <main className="flex min-h-screen flex-col space-y-6 p-6">
      <header className="flex items-center justify-between">
        <DefaultHeader
          logout={logout}
          logoutPlaceholder={translate("common.logout")}
          title={translate("diet.detail.title")}
        />
      </header>
    </main>
  );
}
