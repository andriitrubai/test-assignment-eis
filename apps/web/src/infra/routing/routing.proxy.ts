import createMiddleware from "next-intl/middleware";

import { routing } from "./routing.config";

export const routingProxy = createMiddleware(routing);
