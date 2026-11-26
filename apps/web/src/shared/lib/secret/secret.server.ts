import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";

const digest = (value: string): Buffer => {
  return createHash("sha256").update(value).digest();
};

export const isSecretEqual = (candidate: string | null | undefined, secret: string): boolean => {
  if (typeof candidate !== "string" || candidate === "") {
    return false;
  }

  return timingSafeEqual(digest(candidate), digest(secret));
};
