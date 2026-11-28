import type { AppNotFoundViewProps } from "./views/app-not-found.view";

export const appNotFoundMocks = {
  figma: {
    code: "404",
    title: "Oih! Lehte ei leitud",
    description: "Tundub, et otsitud leht on kaduma läinud. Mine tagasi avalehele ja leia endale vajalik info.",
    homeLabel: "Tagasi avalehele",
  },
} satisfies Record<string, AppNotFoundViewProps>;
