import { AppRootEntry } from "@/bootstrap/entries/app/app.root.entry";

import type { App } from "@/infra/types";

export const metadata: App.Metadata = { title: "EIS Platform" };

const Layout: App.Layout<"/"> = ({ children }) => {
  return <AppRootEntry>{children}</AppRootEntry>;
};

export default Layout;
