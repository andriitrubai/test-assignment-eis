import * as z from "zod";

const text = (max: number) => z.string().trim().min(1).max(max);

const phonePattern = /^(?=(?:\D*\d){7,15}\D*$)\(?\+?[\d\s()-]+$/;

export const contactRequestSchema = z.strictObject({
  name: text(255),
  email: text(255).check(z.email()),
  phone: text(255).regex(phonePattern),
  company_name: text(255),
  message: text(5000),
  consent: z.literal(true),
});

export const contactRequestSubmissionSchema = contactRequestSchema.extend({
  consent_text: text(255),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;

export type ContactRequestField = keyof ContactRequest;

export type ContactRequestError = "required" | "tooLong" | "email" | "phone" | "consent";

export type ContactRequestErrors = Partial<Record<ContactRequestField, ContactRequestError>>;

export const contactRequestFields = Object.keys(contactRequestSchema.shape) as ContactRequestField[];

export const contactRequestPath = "/api/contact";

export type ContactRequestTrap = {
  website: string;
  elapsed_ms: number;
};

const toContactRequestError = (field: ContactRequestField, issue: z.core.$ZodIssue): ContactRequestError => {
  if (field === "consent") return "consent";
  if (issue.code === "too_big") return "tooLong";
  if (issue.code === "invalid_format") return field === "phone" ? "phone" : "email";
  return "required";
};

export const parseContactRequest = (
  values: Record<ContactRequestField, unknown>,
): { request: ContactRequest; errors: null } | { request: null; errors: ContactRequestErrors } => {
  const result = contactRequestSchema.safeParse(values);

  if (result.success) {
    return { request: result.data, errors: null };
  }

  const errors: ContactRequestErrors = {};

  for (const issue of result.error.issues) {
    const field = issue.path[0];

    if (typeof field === "string" && contactRequestFields.includes(field as ContactRequestField)) {
      errors[field as ContactRequestField] ??= toContactRequestError(field as ContactRequestField, issue);
    }
  }

  return { request: null, errors };
};

export type ContactRequestResult = "success" | "captcha" | "failure";

export const captchaErrorCode = "CAPTCHA_VALIDATION_ERROR";

const isCaptchaError = async (response: Response): Promise<boolean> => {
  if (response.status !== 400) return false;

  try {
    const body = (await response.json()) as { errors?: { extensions?: { code?: unknown } }[] };

    return body.errors?.some((error) => error.extensions?.code === captchaErrorCode) === true;
  } catch {
    return false;
  }
};

export const sendContactRequest = async (
  request: ContactRequest,
  trap: ContactRequestTrap,
  consentText: string,
  turnstileToken: string | null = null,
): Promise<ContactRequestResult> => {
  try {
    const response = await fetch(contactRequestPath, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...request,
        ...trap,
        consent_text: consentText,
        ...(turnstileToken ? { turnstile_token: turnstileToken } : {}),
      }),
    });

    if (response.ok) return "success";

    return (await isCaptchaError(response)) ? "captcha" : "failure";
  } catch {
    return "failure";
  }
};
