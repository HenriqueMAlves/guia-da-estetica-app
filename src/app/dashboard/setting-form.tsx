// src/app/dashboard/settings-form.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { save } from "./actions";
import { Dictionary } from "@/i18n/dictionaries";

type SettingsText = Dictionary["dashboard"]["settings"];

export function SettingsForm({ t }: { t: SettingsText }) {
  const [role, setRole] = useState("viewer");
  const [active, setActive] = useState(true);

  return (
    <form action={save} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">{t.name}</Label>
        <Input id="name" name="name" placeholder={t.namePlaceholder} />
      </div>

      <div className="space-y-2">
        <Label>{t.role}</Label>
        <input type="hidden" name="role" value={role} />
        <Select value={role} onValueChange={setRole}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="viewer">{t.roles.viewer}</SelectItem>
            <SelectItem value="editor">{t.roles.editor}</SelectItem>
            <SelectItem value="admin">{t.roles.admin}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <input type="hidden" name="active" value={String(active)} />
        <Switch id="active" checked={active} onCheckedChange={setActive} />
        <Label htmlFor="active">{t.active}</Label>
      </div>

      <Button type="submit">{t.save}</Button>
    </form>
  );
}
