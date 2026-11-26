export type RawEnvValue = string | undefined;

export class EnvValidationError extends Error {
  readonly variable: string;

  constructor(variable: string, reason: string) {
    super(`Environment variable ${variable} ${reason}`);
    this.name = "EnvValidationError";
    this.variable = variable;
  }
}

const normalize = (value: RawEnvValue): string | undefined => {
  const trimmed = value?.trim();

  return trimmed === undefined || trimmed === "" ? undefined : trimmed;
};

const required = (value: RawEnvValue, name: string): string => {
  const normalized = normalize(value);

  if (normalized === undefined) {
    throw new EnvValidationError(name, "is required but not set");
  }

  return normalized;
};

const optional = (value: RawEnvValue, fallback?: string): string | undefined => {
  return normalize(value) ?? fallback;
};

const url = (value: RawEnvValue, name: string): URL => {
  const normalized = required(value, name);

  if (!URL.canParse(normalized)) {
    throw new EnvValidationError(name, `must be an absolute URL, got "${normalized}"`);
  }

  return new URL(normalized);
};

export const envReader = { required, optional, url };
