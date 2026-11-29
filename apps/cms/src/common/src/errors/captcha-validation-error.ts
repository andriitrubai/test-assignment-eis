import { createError } from "@directus/errors";

export const CaptchaValidationError = createError("CAPTCHA_VALIDATION_ERROR", "The challenge was not accepted", 400);
