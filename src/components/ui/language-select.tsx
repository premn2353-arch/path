import { useTranslation } from "@/lib/i18n";

const locales = [
  { value: "en", label: "EN" },
  { value: "hi", label: "हिंदी" },
  { value: "ta", label: "தமிழ்" },
] as const;

export function LanguageSelect() {
  const { locale, setLocale, t } = useTranslation();

  return (
    <div className="flex items-center gap-2 rounded-full border border-border/60 bg-card px-3 py-1 text-sm text-foreground">
      <span>{t("header.brand")}</span>
      <select
        value={locale}
        onChange={(event) => setLocale(event.target.value as "en" | "hi" | "ta")}
        className="rounded-full border border-border bg-background px-2 py-1 text-sm outline-none"
      >
        {locales.map((localeOption) => (
          <option key={localeOption.value} value={localeOption.value}>
            {localeOption.label}
          </option>
        ))}
      </select>
    </div>
  );
}
