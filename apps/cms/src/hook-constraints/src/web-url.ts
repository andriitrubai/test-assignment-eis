import type { RegisterFunctions } from "@directus/extensions";
import type { Accountability } from "@directus/types";
import { type PagesEntity, type PlainFields } from "@eis/cms-common";

export const registerWebUrl = ({ filter }: RegisterFunctions) => {
  filter<PlainFields<PagesEntity>[]>("pages.items.read", (payload, _meta, { accountability }) => {
    const cmsUrl = loggedIn(accountability) ? cmsPublicUrl() : null;

    for (const item of payload) {
      if (!loggedIn(accountability) && !Object.hasOwn(item, "env_cms_url")) continue;
      item.env_cms_url = cmsUrl;
    }

    return payload;
  });
};

const loggedIn = (accountability: Accountability | null) => Boolean(accountability?.user);

const cmsPublicUrl = (): string | null => publicUrl(process.env.PUBLIC_URL);

const publicUrl = (value: string | undefined): string | null => {
  const trimmed = value?.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    const path = url.pathname.replace(/\/$/, "");
    return `${url.origin}${path}${url.search}`;
  } catch {
    return null;
  }
};
