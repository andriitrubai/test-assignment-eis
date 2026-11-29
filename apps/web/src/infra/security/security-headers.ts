export type SecurityHeader = {
  key: string;
  value: string;
};

export type SecurityHeadersOptions = {
  frameAncestors: readonly string[];
  development: boolean;
  upgradeInsecureRequests: boolean;
};

export const denyFraming: readonly string[] = ["'none'"];

export const turnstileOrigin = "https://challenges.cloudflare.com";

const isFramingDenied = (frameAncestors: readonly string[]): boolean =>
  frameAncestors.length === 0 || frameAncestors.includes("'none'");

export const buildContentSecurityPolicy = ({
  frameAncestors,
  development,
  upgradeInsecureRequests,
}: SecurityHeadersOptions): string => {
  const scriptSources = ["'self'", "'unsafe-inline'", ...(development ? ["'unsafe-eval'"] : []), turnstileOrigin];
  const ancestors = isFramingDenied(frameAncestors) ? denyFraming : frameAncestors;

  const directives = [
    "default-src 'self'",
    `script-src ${scriptSources.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    `frame-src 'self' ${turnstileOrigin}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    `frame-ancestors ${ancestors.join(" ")}`,
    ...(upgradeInsecureRequests ? ["upgrade-insecure-requests"] : []),
  ];

  return directives.join("; ");
};

export const buildSecurityHeaders = (options: SecurityHeadersOptions): SecurityHeader[] => [
  { key: "Content-Security-Policy", value: buildContentSecurityPolicy(options) },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  ...(isFramingDenied(options.frameAncestors) ? [{ key: "X-Frame-Options", value: "DENY" }] : []),
];

export const resolveSecurityHeaders = (frameAncestors: readonly string[]): SecurityHeader[] =>
  buildSecurityHeaders({
    frameAncestors,
    development: process.env.NODE_ENV === "development",
    upgradeInsecureRequests: process.env.WEB_PUBLIC_URL?.trim().startsWith("https://") === true,
  });
