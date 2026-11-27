import { proxyDirectusAsset } from "@/infra/directus/index.server";

export const GET = async (request: Request, context: RouteContext<"/api/assets/[id]">): Promise<Response> => {
  const { id } = await context.params;

  return proxyDirectusAsset(request, id);
};
