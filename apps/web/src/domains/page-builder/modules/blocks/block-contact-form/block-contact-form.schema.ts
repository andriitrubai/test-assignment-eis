import * as z from "zod";

import { contentLinkSchema } from "@/infra/content";

const icon = z.string().min(1);

export const blockContactFormLinkSchema = z.object({
  label: z.string().min(1),
  link: contentLinkSchema.nullable(),
  iconLeft: icon.nullable(),
  iconRight: icon.nullable(),
});

export const blockContactFormItemSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  links: z.array(blockContactFormLinkSchema),
});

export const blockContactFormSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1).nullable(),
  formTitle: z.string().min(1).nullable(),
  items: z.array(blockContactFormItemSchema),
});

export type BlockContactFormLink = z.infer<typeof blockContactFormLinkSchema>;

export type BlockContactFormItem = z.infer<typeof blockContactFormItemSchema>;

export type BlockContactFormData = z.infer<typeof blockContactFormSchema>;
