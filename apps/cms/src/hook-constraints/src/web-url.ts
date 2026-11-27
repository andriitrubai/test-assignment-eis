import type { RegisterFunctions } from "@directus/extensions";
import type { Accountability } from "@directus/types";
import { type PagesEntity, type PlainFields } from "@eis/cms-common";

export const registerWebUrl = ({ filter }: RegisterFunctions) => {
  filter<PlainFields<PagesEntity>[]>("pages.items.read", (payload, _meta, { accountability }) => {
    const url = loggedIn(accountability) ? webPublicUrl() : null;

    for (const item of payload) {
      if (!loggedIn(accountability) && !Object.hasOwn(item, "env_web_url")) continue;
      item.env_web_url = url;
    }

    return payload;
  });
};

const loggedIn = (accountability: Accountability | null) => Boolean(accountability?.user);

const webPublicUrl = (): string | null => {
  const value = process.env.WEB_PUBLIC_URL?.trim();
  if (!value) return null;

  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    const path = url.pathname.replace(/\/$/, "");
    return `${url.origin}${path}${url.search}`;
  } catch {
    return null;
  }
};
