import "server-only";

import { cache } from "react";

import { siteSeoRepository } from "../repositories/directus-site-seo.repository.server";

import type { SiteSeo } from "../types/site-seo.types";
import type { Locale } from "next-intl";

export const getSiteSeo = cache(async (locale: Locale): Promise<SiteSeo> => siteSeoRepository.findSiteSeo(locale));
