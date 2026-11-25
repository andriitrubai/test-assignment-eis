import { NextFunction, Request, Response } from "express";

import getPhase from "../functions/get-phase";

export const assertAccess = (req: Request, res: Response, next: NextFunction) => {
  const phase = getPhase();

  if (phase === "development") {
    return next();
  }

  if (!req.accountability || !req.accountability.admin) {
    return res.status(403).send("Forbidden");
  }

  return next();
};
