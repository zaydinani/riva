import { z } from 'zod';

/**
 * Environment variables, validated once at startup.
 * A wrong value stops the build with a clear message instead of failing later.
 */
export const envSchema = z
  .object({
    DATA_SOURCE: z.enum(['demo', 'api']).default('demo'),
    NEXT_PUBLIC_SITE_URL: z
      .url()
      .default('http://localhost:3000')
      .transform((url) => url.replace(/\/+$/, '')),
    API_URL: z
      .union([z.url(), z.literal('')])
      .optional()
      .transform((value) => value || undefined),
  })
  .refine((env) => env.DATA_SOURCE !== 'api' || env.API_URL !== undefined, {
    message: 'API_URL is required when DATA_SOURCE=api',
    path: ['API_URL'],
  });

export type Env = z.infer<typeof envSchema>;

/** Validates a set of raw variables (exported for tests). */
export function parseEnv(raw: Record<string, string | undefined>): Env {
  const result = envSchema.safeParse(raw);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `  - ${issue.path.join('.') || 'env'}: ${issue.message}`)
      .join('\n');
    throw new Error(`Invalid environment variables:\n${details}`);
  }
  return result.data;
}

export const env: Env = parseEnv({
  DATA_SOURCE: process.env.DATA_SOURCE,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  API_URL: process.env.API_URL,
});
