import * as z from "zod";

export const contentLinkSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("page"), href: z.string().startsWith("/") }),
  z.object({ type: z.literal("url"), href: z.string().min(1) }),
  z.object({ type: z.literal("phone"), href: z.string().regex(/^tel:\S+$/) }),
  z.object({ type: z.literal("email"), href: z.string().regex(/^mailto:\S+$/) }),
  z.object({ type: z.literal("action"), action: z.enum(["contact-popup"]) }),
]);

export type ContentLink = z.infer<typeof contentLinkSchema>;
