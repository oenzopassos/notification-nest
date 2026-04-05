import z from "zod";

const zUrl = (message = "URL Inválida") =>
  z.string().refine((value) => {
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  }, { message });

export const envSchema = z.object({
    DATABASE_URL: zUrl(),
    PORT: z.coerce.number().optional().default(3333),
})

export type Env = z.infer<typeof envSchema>