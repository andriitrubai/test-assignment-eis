"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export const contactTurnstileAction = "contact";

type TurnstileOptions = {
  sitekey: string;
  action: typeof contactTurnstileAction;
  theme: "auto";
  size: "flexible";
  callback: (token: string) => void;
} & Record<"expired-callback" | "error-callback", () => unknown>;

export type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileOptions) => string | undefined;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export const turnstileScriptUrl = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

const turnstileScriptId = "cf-turnstile-script";

const loadTurnstile = (): Promise<TurnstileApi> => {
  if (window.turnstile) return Promise.resolve(window.turnstile);

  return new Promise((resolve, reject) => {
    const existing = document.getElementById(turnstileScriptId);
    const script = existing instanceof HTMLScriptElement ? existing : document.createElement("script");

    script.addEventListener("load", () =>
      window.turnstile ? resolve(window.turnstile) : reject(new Error("turnstile")),
    );
    script.addEventListener("error", () => reject(new Error("turnstile")));

    if (!existing) {
      script.id = turnstileScriptId;
      script.src = turnstileScriptUrl;
      script.async = true;
      document.head.append(script);
    }
  });
};

export type ContactFormTurnstile = {
  isEnabled: boolean;
  token: string | null;
  reset: () => void;
};

export const useContactFormTurnstile = (siteKey: string | undefined) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<{ api: TurnstileApi; id: string } | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!siteKey || !container) return;

    let isActive = true;

    loadTurnstile()
      .then((api) => {
        if (!isActive) return;

        const id = api.render(container, {
          sitekey: siteKey,
          action: contactTurnstileAction,
          theme: "auto",
          size: "flexible",
          callback: (value) => setToken(value),
          "expired-callback": () => setToken(null),
          "error-callback": () => {
            setToken(null);
            return true;
          },
        });

        if (id !== undefined) widgetRef.current = { api, id };
      })
      .catch(() => setToken(null));

    return () => {
      isActive = false;

      const widget = widgetRef.current;

      widgetRef.current = null;
      widget?.api.remove(widget.id);
    };
  }, [siteKey]);

  const reset = useCallback(() => {
    const widget = widgetRef.current;

    setToken(null);
    widget?.api.reset(widget.id);
  }, []);

  const turnstile: ContactFormTurnstile = { isEnabled: Boolean(siteKey), token, reset };

  return { containerRef, turnstile };
};
