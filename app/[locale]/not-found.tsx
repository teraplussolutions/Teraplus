import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <div className="mx-auto max-w-lg px-6 py-24 text-center">
      <h1 className="text-4xl font-bold text-intel-text">{t("title")}</h1>
      <p className="mt-4 text-intel-muted">{t("text")}</p>
      <div className="mt-8">
        <Button href="/">{t("home")}</Button>
      </div>
    </div>
  );
}
