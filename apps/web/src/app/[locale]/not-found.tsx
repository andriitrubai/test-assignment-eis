import { getTranslations } from "next-intl/server";

import { AppNotFoundView } from "@/domains/app/index.server";

const NotFound = async () => {
  const t = await getTranslations("app.notFound");

  return (
    <main>
      <AppNotFoundView code={t("code")} title={t("title")} description={t("description")} homeLabel={t("homeLink")} />
    </main>
  );
};

export default NotFound;
