import type { ResolvedPage } from "@/domains/pages";

export type CmsPageScreenProps = { page: ResolvedPage };

export const CmsPageScreen = ({ page }: CmsPageScreenProps) => {
  return (
    <section>
      <h1>{page.title}</h1>
    </section>
  );
};
