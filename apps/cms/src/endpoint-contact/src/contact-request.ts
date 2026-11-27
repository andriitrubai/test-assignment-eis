import { z } from "zod";

const text = (max: number) => z.string().trim().min(1).max(max);

export const contactRequestSchema = z.strictObject({
  name: text(255),
  email: text(255).check(z.email()),
  phone: text(255),
  company_name: text(255),
  message: text(5000),
});
