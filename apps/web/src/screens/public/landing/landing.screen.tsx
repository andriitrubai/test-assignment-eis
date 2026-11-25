import { useTranslations } from "next-intl";

export const LandingScreen = () => {
  const t = useTranslations("landing");

  return (
    <section>
      <h1>{t("test")}</h1>
    </section>
  );
};
