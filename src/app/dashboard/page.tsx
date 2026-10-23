import { LanguageSwitcher } from "@/components/language-switcher";
import { LogoutButton } from "@/components/logout-button";
import { getTranslations } from "@/i18n/server";

export default async function DashboardPage() {
  const { translate } = await getTranslations();

  return (
    <main className="space-y-6 p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">
          {translate("dashboard.title")}
        </h1>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <LogoutButton />
        </div>
      </header>

      <p>{translate("dashboard.welcome", { name: "admin" })}</p>

      <section className="grid grid-cols-2 gap-4">
        <div className="rounded border p-4">
          <p className="text-sm">{translate("dashboard.stats.users")}</p>
        </div>
        <div className="rounded border p-4">
          <p className="text-sm">{translate("dashboard.stats.sessions")}</p>
        </div>
      </section>
    </main>
  );
}
