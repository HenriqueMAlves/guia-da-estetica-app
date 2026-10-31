import { LanguageSwitcher } from "@/components/language-switcher";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getTranslations } from "@/i18n/server";
import { SettingsForm } from "./setting-form";
import { Button } from "@/components/ui/button";
import { logout } from "./actions";
import { ThemePreview } from "./theme-preview";
import { ThemeToggle } from "@/components/theme-toggle";
import SideMenuComponent from "@/components/side-menu-component";

export default async function DashboardPage() {
  const { translate } = await getTranslations();

  const settingsText = {
    title: translate("dashboard.settings.title"),
    name: translate("dashboard.settings.name"),
    namePlaceholder: translate("dashboard.settings.namePlaceholder"),
    role: translate("dashboard.settings.role"),
    roles: {
      viewer: translate("dashboard.settings.roles.viewer"),
      editor: translate("dashboard.settings.roles.editor"),
      admin: translate("dashboard.settings.roles.admin"),
    },
    active: translate("dashboard.settings.active"),
    save: translate("dashboard.settings.save"),
  };

  return (
    <main className="space-y-6 p-6">
      <header className="flex items-center justify-between">
        <SideMenuComponent />
        <h1 className="text-2xl font-semibold pl-20">
          {translate("dashboard.title")}
        </h1>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageSwitcher />
          <form action={logout}>
            <Button variant="ghost" type="submit">
              {translate("common.logout")}
            </Button>
          </form>
        </div>
      </header>

      <section className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardDescription>
              {translate("dashboard.stats.users")}
            </CardDescription>
            <CardTitle>1.248</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>
              {translate("dashboard.stats.sessions")}
            </CardDescription>
            <CardTitle>312</CardTitle>
          </CardHeader>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>{translate("dashboard.settings.title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <SettingsForm t={settingsText} />
        </CardContent>
      </Card>

      <ThemePreview />
    </main>
  );
}
