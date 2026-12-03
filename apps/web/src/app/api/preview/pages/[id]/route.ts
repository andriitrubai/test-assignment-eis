import { acceptPagePreview } from "@/domains/page-builder/index.server";

export const POST = async (request: Request, context: RouteContext<"/api/preview/pages/[id]">): Promise<Response> => {
  const { id } = await context.params;

  return acceptPagePreview(request, id);
};
