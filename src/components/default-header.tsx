import SideMenuComponent from "./side-menu-component";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./language-switcher";
import { Button } from "./ui/button";

type Props = {
  logout: (formData: FormData) => void | Promise<void>;
  logoutPlaceholder: string;
  title: string;
};

export default async function DefaultHeader(props: Props) {
  return (
    <>
      <SideMenuComponent />
      <h1 className="text-2xl font-semibold pl-15">{props.title}</h1>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <LanguageSwitcher />
        <form action={props.logout}>
          <Button variant="ghost" type="submit">
            {props.logoutPlaceholder}
          </Button>
        </form>
      </div>
    </>
  );
}
