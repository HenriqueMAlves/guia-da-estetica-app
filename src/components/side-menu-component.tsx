import { SideMenu } from "@/components/side-menu";
import { getTranslations } from "@/i18n/server";

export default async function SideMenuComponent() {
  const { translate } = await getTranslations();

  const items = [
    { href: "/dashboard", label: translate("dashboard.title") },
    { href: "/workout", label: translate("workout.title") },
  ];

  return (
    <>
      <SideMenu items={items} />
    </>
  );
}
