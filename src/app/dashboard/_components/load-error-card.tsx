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
        <p role="alert" className="text-destructive">
          {translate("dashboard.loadError")}
        </p>
      </CardContent>
    </Card>
  );
}
