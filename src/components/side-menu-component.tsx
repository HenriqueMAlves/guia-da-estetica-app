import { Dumbbell, LayoutDashboard, Utensils } from "lucide-react";
import { SideMenu } from "@/components/side-menu";
import { getTranslations } from "@/i18n/server";

export default async function SideMenuComponent() {
  const { translate } = await getTranslations();

  const items = [
    {
      href: "/dashboard",
      label: translate("dashboard.title"),
      icon: <LayoutDashboard />,
    },
    {
      href: "/workout",
      label: translate("workout.title"),
      icon: <Dumbbell />,
    },
    {
      href: "/diet",
      label: translate("diet.title"),
      icon: <Utensils />,
    },
  ];

  return <SideMenu items={items} />;
}
