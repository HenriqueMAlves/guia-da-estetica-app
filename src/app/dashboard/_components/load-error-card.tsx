import AlertMessage from "@/components/alert-message";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getTranslations } from "@/i18n/server";

export default async function LoadErrorCard({ title }: { title: string }) {
  const { translate } = await getTranslations();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <AlertMessage>{translate("dashboard.loadError")}</AlertMessage>
      </CardContent>
    </Card>
  );
}
