"use client";

import { createContext } from "@eis/dds-utils";
import type { NavbarRootContextData } from "./navbar.types";

export const [NavbarRootContextProvider, useNavbarRootContext] = createContext<NavbarRootContextData>("Navbar.Root");
