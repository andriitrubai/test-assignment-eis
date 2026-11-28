import { createSiteTextFileHandler } from "@/domains/app/index.server";

export const dynamic = "force-dynamic";

export const GET = createSiteTextFileHandler("robotsTxt");
