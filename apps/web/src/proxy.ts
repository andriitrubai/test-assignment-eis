import { routingProxy } from "@/infra/routing/routing-proxy";

export default routingProxy;

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
