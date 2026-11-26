import { appFooterMocks } from "./app-footer/app-footer.mock";
import { appNavbarMocks } from "./app-navbar/app-navbar.mock";

import type { ScaffoldData } from "./scaffold.schema";

const full: ScaffoldData = { navbar: appNavbarMocks.full, footer: appFooterMocks.full };

const minimal: ScaffoldData = { navbar: appNavbarMocks.minimal, footer: appFooterMocks.minimal };

export const scaffoldMocks = { full, minimal };
