import { Readable } from "node:stream";

import { InvalidPayloadError } from "@directus/errors";
import type { ApiExtensionContext, RegisterFunctions } from "@directus/extensions";
import type { PrimaryKey } from "@directus/types";
import type { Knex } from "knex";

import { itemsServiceFactory, type BlockTabsCardEntity, type PlainFields } from "@eis/cms-common";

type MediaCard = PlainFields<BlockTabsCardEntity>;

export const registerYoutubeCover = ({ filter }: RegisterFunctions, context: ApiExtensionContext) => {
  filter<Partial<MediaCard>>("block_tabs_card.items.create", async (payload, _meta, { database }) => {
    await fillYoutubeCover(context, database, payload);
    return payload;
  });

  filter<Partial<MediaCard>>("block_tabs_card.items.update", async (payload, meta, { database }) => {
    if (meta.keys?.length !== 1) return payload;
    await fillYoutubeCover(context, database, payload, meta.keys[0]);
    return payload;
  });
};

const fillYoutubeCover = async (
  context: ApiExtensionContext,
  database: Knex,
  payload: Partial<MediaCard>,
  key?: PrimaryKey,
) => {
  const existing = key ? await readItem(context, database, key) : null;
  const type = payload.type ?? existing?.type;
  const url = payload.url ?? existing?.url;

  if (type === "file") {
    const file = "file" in payload ? payload.file : existing?.file;
    if (!file) throw new InvalidPayloadError({ reason: "Select a video file" });
    const cover = "cover" in payload ? payload.cover : existing?.cover;
    if (!cover) throw new InvalidPayloadError({ reason: "Add a cover image" });
    return;
  }

  if (type !== "youtube") return;
  if (!url) throw new InvalidPayloadError({ reason: "Enter a YouTube URL" });

  const videoId = youtubeId(url);
  if (!videoId) throw new InvalidPayloadError({ reason: "Enter a YouTube URL" });

  const cover = "cover" in payload ? payload.cover : existing?.cover;
  if (cover) return;

  const thumbnail = await youtubeCover(videoId);
  if (!thumbnail) return;

  const { FilesService } = context.services;
  const files = new FilesService({
    schema: await context.getSchema(),
    knex: database,
    accountability: null,
  });

  try {
    const fileId = await files.uploadOne(Readable.from(thumbnail), {
      filename_download: `${videoId}.jpg`,
      type: "image/jpeg",
      storage: "local",
      title: videoId,
    });
    payload.cover = String(fileId);
  } catch {
    return;
  }
};

const readItem = async (context: ApiExtensionContext, database: Knex, key: PrimaryKey) => {
  const [items] = await itemsServiceFactory(["block_tabs_card"], context, database);
  const [row] = await items.readByQuery({
    filter: { id: { _eq: key } },
    fields: ["type", "url", "file", "cover"],
    limit: 1,
  });

  return row ?? null;
};

const youtubeId = (url: string) => {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./, "");
  if (host === "youtu.be") return asVideoId(parsed.pathname.slice(1).split("/")[0]);

  if (
    host !== "youtube.com" &&
    host !== "m.youtube.com" &&
    host !== "music.youtube.com" &&
    host !== "youtube-nocookie.com"
  ) {
    return null;
  }

  const fromQuery = parsed.searchParams.get("v");
  if (fromQuery) return asVideoId(fromQuery);

  const [, kind, id] = parsed.pathname.split("/");
  if (kind === "embed" || kind === "shorts" || kind === "live" || kind === "v") return asVideoId(id);
  return null;
};

const asVideoId = (value: string | undefined) => (value && /^[\w-]{11}$/.test(value) ? value : null);

const youtubeCover = async (videoId: string) => {
  const max = await coverBytes(videoId, "maxresdefault");
  if (max) return max;
  return coverBytes(videoId, "hqdefault");
};

const coverBytes = async (videoId: string, quality: "maxresdefault" | "hqdefault") => {
  try {
    const response = await fetch(`https://i.ytimg.com/vi/${videoId}/${quality}.jpg`);
    if (!response.ok) return null;
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.length < 1000) return null;
    return bytes;
  } catch {
    return null;
  }
};
