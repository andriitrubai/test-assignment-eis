import { z } from "zod";

const text = (max: number) => z.string().trim().min(1).max(max);

const correspondenceRetentionYears = 5;

export const contactTurnstileAction = "contact";

export const consentTextVersions = [
  { version: "et-1", text: "Nõustun oma andmete töötlemisega päringule vastamiseks." },
  { version: "en-1", text: "I agree to the processing of my data to answer this request." },
] as const;

const consentTexts: readonly string[] = consentTextVersions.map((item) => item.text);

const isConsentText = (value: string): boolean => consentTexts.includes(value);

export const contactRequestSchema = z.strictObject({
  name: text(255),
  email: text(255).check(z.email()),
  phone: text(255),
  company_name: text(255),
  message: text(5000),
  consent: z.literal(true),
  consent_text: z.string().refine(isConsentText),
  turnstile_token: z.string().trim().min(1).max(2048).optional(),
});

export type ContactRequestInput = z.infer<typeof contactRequestSchema>;

export const retentionUntil = (now = new Date()): string => {
  const expires = new Date(now);
  expires.setUTCFullYear(expires.getUTCFullYear() + correspondenceRetentionYears);
  return expires.toISOString();
};
