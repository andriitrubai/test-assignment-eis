import { randomBytes } from "node:crypto";

import { EndpointExtensionContext } from "@directus/extensions";

import { adminAccountability } from "../constants";

const adminUserId = "9f06573a-802c-4efb-aaa1-d46b44ca8e66";
const mcpUserId = "babd3013-a6f5-4fa0-8df4-42b5642ca5a9";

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

  const mcpUser = await database("directus_users").where({ id: mcpUserId }).first("id", "token");

  if (!mcpUser) return;

  const configuredToken = process.env.MCP_TOKEN?.trim();

  if (configuredToken) {
    if (mcpUser.token !== configuredToken) {
      await database("directus_users").where({ id: mcpUserId }).update({ token: configuredToken });
    }
    return;
  }

  if (mcpUser.token) return;

  const token = randomBytes(32).toString("base64url");
  await database("directus_users").where({ id: mcpUserId }).update({ token });
  console.log(
    [
      "",
      "================================================================================",
      "MCP TOKEN CREATED",
      "Send it as Authorization: Bearer, not in the URL.",
      "This value is printed only once. Set MCP_TOKEN to choose a token yourself.",
      token,
      "================================================================================",
      "",
    ].join("\n"),
  );
};

export default syncDemoCredentials;
