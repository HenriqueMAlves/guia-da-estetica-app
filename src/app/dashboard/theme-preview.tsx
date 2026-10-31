// src/components/theme-preview.tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const colors = [
  { name: "background", cls: "bg-background" },
  { name: "foreground", cls: "bg-foreground" },
  { name: "card", cls: "bg-card" },
  { name: "primary", cls: "bg-primary" },
  { name: "primary-foreground", cls: "bg-primary-foreground" },
  { name: "secondary", cls: "bg-secondary" },
  { name: "muted", cls: "bg-muted" },
  { name: "accent", cls: "bg-accent" },
  { name: "destructive", cls: "bg-destructive" },
  { name: "border", cls: "bg-border" },
  { name: "input", cls: "bg-input" },
  { name: "ring", cls: "bg-ring" },
  { name: "sidebar", cls: "bg-sidebar" },
  { name: "sidebar-accent", cls: "bg-sidebar-accent" },
];

const radii = [
  { name: "sm", cls: "rounded-sm" },
  { name: "md", cls: "rounded-md" },
  { name: "lg", cls: "rounded-lg" },
  { name: "xl", cls: "rounded-xl" },
];

const variants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
] as const;

export function ThemePreview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Preview do tema</CardTitle>
        <CardDescription>
          Tokens do globals.css e componentes com o tema atual
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-8">
        <section className="space-y-3">
          <h3 className="text-sm font-medium">Cores</h3>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {colors.map((c) => (
              <div key={c.name} className="flex items-center gap-2">
                <span
                  className={`${c.cls} h-8 w-8 shrink-0 rounded-md border`}
                />
                <span className="text-xs">{c.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-medium">Raio (--radius)</h3>
          <div className="flex gap-4">
            {radii.map((r) => (
              <div key={r.name} className="flex flex-col items-center gap-1">
                <div className={`${r.cls} h-12 w-12 border bg-primary`} />
                <span className="text-xs">{r.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-medium">Botões</h3>
          <div className="flex flex-wrap gap-2">
            {variants.map((v) => (
              <Button key={v} variant={v}>
                {v}
              </Button>
            ))}
            <Button size="sm">sm</Button>
            <Button size="lg">lg</Button>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-medium">Formulário</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="preview-input">Campo</Label>
              <Input id="preview-input" placeholder="Digite algo" />
            </div>
            <div className="flex items-center gap-2 self-end">
              <Switch id="preview-switch" defaultChecked />
              <Label htmlFor="preview-switch">Switch</Label>
            </div>
          </div>
        </section>
      </CardContent>
    </Card>
  );
}
