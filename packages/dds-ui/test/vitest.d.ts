declare module "vitest" {
  export interface ProvidedContext {
    viewport: { width: number; height: number };
  }
}

export {};
