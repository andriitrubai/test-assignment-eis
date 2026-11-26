import { getTranslations } from "next-intl/server";

import { Link } from "@/infra/routing";

const NotFound = async () => {
  const t = await getTranslations("app.notFound");

  return (
    <main>
      <h1>{t("title")}</h1>
      <p>{t("description")}</p>
      <Link href="/">{t("homeLink")}</Link>
    </main>
  );
};

export default NotFound;
