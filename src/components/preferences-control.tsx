import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";

type Props = {
  className?: string;
};

export function PreferencesControls({ className }: Props) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <ThemeToggle />
      <LanguageSwitcher />
    </div>
  );
}
