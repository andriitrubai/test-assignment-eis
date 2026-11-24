export type IsServerCheck = () => boolean;

const detectServer: IsServerCheck = () => typeof window === "undefined";

let isServerCheck: IsServerCheck = detectServer;

export const runtime = {
  isServer: (): boolean => isServerCheck(),

  isClient: (): boolean => !isServerCheck(),

  setIsServer(check: IsServerCheck): void {
    isServerCheck = check;
  },

  reset(): void {
    isServerCheck = detectServer;
  },
};
