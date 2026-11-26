"use client";

import { createContext } from "@eis/dds-utils";
import type { NavbarMobileMenuContextData } from "./navbar.types";

export const [NavbarMobileMenuContextProvider, useNavbarMobileMenuContext] =
  createContext<NavbarMobileMenuContextData>("Navbar.MobileMenu");
