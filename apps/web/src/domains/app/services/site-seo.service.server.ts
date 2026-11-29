import "server-only";

import { cache } from "react";

import { siteSeoRepository } from "../repositories/directus-site-seo.repository.server";

import type { SeoFields } from "@/infra/content";
import type { Locale } from "next-intl";

export const getSiteSeo = cache(async (locale: Locale): Promise<SeoFields> => siteSeoRepository.findSiteSeo(locale));
