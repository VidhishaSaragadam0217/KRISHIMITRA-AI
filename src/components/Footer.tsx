import { Leaf } from "lucide-react";
import { useLang } from "@/lib/i18n";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="mt-20 border-t border-border bg-muted/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 sm:flex-row">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Leaf className="h-4 w-4 text-primary" />
          <span className="font-semibold text-foreground">{t("brand")}</span>
          <span>·</span>
          <span>{t("footer.copy")}</span>
        </div>
        <div className="text-xs text-muted-foreground">© {new Date().getFullYear()}</div>
      </div>
    </footer>
  );
}