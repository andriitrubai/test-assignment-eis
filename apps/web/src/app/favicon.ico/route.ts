import { handleFaviconRequest } from "@/domains/app/index.server";

export const dynamic = "force-dynamic";

export const GET = (request: Request): Promise<Response> => handleFaviconRequest(request);
