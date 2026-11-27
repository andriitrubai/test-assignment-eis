export const serviceStatuses = ["open", "closed", "coming_soon"] as const;

export const serviceTypes = ["finding_financing", "knowledge_development", "skills_enhancement"] as const;

export const serviceTargetGroups = ["large_company", "sme", "startup"] as const;

export type ServiceStatus = (typeof serviceStatuses)[number];

export type ServiceType = (typeof serviceTypes)[number];

export type ServiceTargetGroup = (typeof serviceTargetGroups)[number];

const isOneOf = <TValue extends string>(values: readonly TValue[], value: unknown): value is TValue => {
  return typeof value === "string" && (values as readonly string[]).includes(value);
};

export const isServiceStatus = (value: unknown): value is ServiceStatus => isOneOf(serviceStatuses, value);

export const isServiceType = (value: unknown): value is ServiceType => isOneOf(serviceTypes, value);

export const isServiceTargetGroup = (value: unknown): value is ServiceTargetGroup =>
  isOneOf(serviceTargetGroups, value);
