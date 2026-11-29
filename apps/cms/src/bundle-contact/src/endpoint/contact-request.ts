import { z } from "zod";

const text = (max: number) => z.string().trim().min(1).max(max);

const correspondenceRetentionYears = 5;

export const contactRequestSchema = z.strictObject({
  name: text(255),
  email: text(255).check(z.email()),
  phone: text(255),
  company_name: text(255),
  message: text(5000),
  consent: z.literal(true),
  turnstile_token: z.string().trim().min(1).max(2048).optional(),
});

export type ContactRequestInput = z.infer<typeof contactRequestSchema>;

export const retentionUntil = (now = new Date()): string => {
  const expires = new Date(now);
  expires.setUTCFullYear(expires.getUTCFullYear() + correspondenceRetentionYears);
  return expires.toISOString();
};

export const firstForwardedAddress = (forwarded: string | undefined): string | null => {
  const address = forwarded?.split(",")[0]?.trim();
  if (!address) return null;

  return address.slice(0, 64);
};

export const clipUserAgent = (userAgent: string | undefined): string | null => {
  const value = userAgent?.trim();
  if (!value) return null;

  return value.slice(0, 512);
};
