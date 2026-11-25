import { PublicRootEntry } from "@/bootstrap/entries/public/public.root.entry";
import { PublicLayout } from "@/screens/public";

import type { App } from "@/infra/types";

const Layout: App.Layout<"/[locale]"> = ({ children }) => {
  return (
    <PublicRootEntry>
      <PublicLayout>{children}</PublicLayout>
    </PublicRootEntry>
  );
};

export default Layout;
