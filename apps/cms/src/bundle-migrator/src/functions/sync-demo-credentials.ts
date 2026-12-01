import { randomBytes } from "node:crypto";

import { EndpointExtensionContext } from "@directus/extensions";

import { adminAccountability } from "../constants";

const adminUserId = "9f06573a-802c-4efb-aaa1-d46b44ca8e66";
const mcpUserId = "babd3013-a6f5-4fa0-8df4-42b5642ca5a9";
const websiteUserId = "c6e0f4d2-7b39-4f81-9025-3d8c0b1f6e42";

const syncStaticToken = async (
  database: EndpointExtensionContext["database"],
  userId: string,
  configuredToken: string | undefined,
  banner: readonly string[],
) => {
  const user = await database("directus_users").where({ id: userId }).first("id", "token");

  if (!user) return;

  const token = configuredToken?.trim();

  if (token) {
    if (user.token !== token) {
      await database("directus_users").where({ id: userId }).update({ token });
    }

    return;
  }

  if (user.token) return;

  const generated = randomBytes(32).toString("base64url");
  await database("directus_users").where({ id: userId }).update({ token: generated });
  console.log(
    [
      "",
      "================================================================================",
      ...banner,
      generated,
      "================================================================================",
      "",
    ].join("\n"),
  );
};

const syncDemoCredentials = async (context: EndpointExtensionContext) => {
  const { database, getSchema, services } = context;
  const { UsersService } = services;
  const adminEmail = process.env.DIRECTUS_ADMIN_EMAIL || "admin@example.com";
  const adminPassword = process.env.DIRECTUS_ADMIN_PASSWORD || "admin";

  const admin = await database("directus_users").where({ id: adminUserId }).first("id");

  if (admin) {
    await database("directus_users").where({ id: adminUserId }).update({
      email: adminEmail,
      tfa_secret: null,
    });

    const schema = await getSchema({ bypassCache: true });
    const users = new UsersService({
      schema,
      knex: database,
      accountability: adminAccountability,
    });

    await users.updateOne(adminUserId, { password: adminPassword }, { emitEvents: false });
  }

  await syncStaticToken(database, mcpUserId, process.env.MCP_TOKEN, [
    "MCP TOKEN CREATED",
    "Send it as Authorization: Bearer, not in the URL.",
    "This value is printed only once. Set MCP_TOKEN to choose a token yourself.",
  ]);

  await syncStaticToken(database, websiteUserId, process.env.WEBSITE_TOKEN, [
    "WEBSITE TOKEN CREATED",
    "Send it as Authorization: Bearer on server-to-server requests, not in the URL.",
    "It can read published pages only. This value is printed only once.",
    "Set WEBSITE_TOKEN to choose a token yourself.",
  ]);
};

export default syncDemoCredentials;
