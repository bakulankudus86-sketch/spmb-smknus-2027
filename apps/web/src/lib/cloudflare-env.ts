import { getCloudflareContext } from "@opennextjs/cloudflare";

export interface AppCloudflareEnv extends CloudflareEnv {
  MEDIA_BUCKET?: R2Bucket;
  BACKUP_API_TOKEN?: string;
  APPS_SCRIPT_BACKUP_WEBHOOK_URL?: string;
  APPS_SCRIPT_MEDIA_URL?: string;
}

export interface OptionalCloudflareContext {
  env: Partial<AppCloudflareEnv>;
  ctx?: ExecutionContext;
}

/**
 * Safely resolves the OpenNext Cloudflare context.
 * Returns an empty env during Next.js build-time prerendering or plain Node runs.
 */
export async function getOptionalCloudflareContext(): Promise<OptionalCloudflareContext> {
  try {
    const context = await getCloudflareContext({ async: true });
    return {
      env: (context.env ?? {}) as Partial<AppCloudflareEnv>,
      ctx: context.ctx,
    };
  } catch {
    return { env: {} };
  }
}

export async function getRuntimeEnvValue(key: keyof AppCloudflareEnv): Promise<string | undefined> {
  const { env } = await getOptionalCloudflareContext();
  const bindingValue = env[key];
  if (typeof bindingValue === "string" && bindingValue.length > 0) {
    return bindingValue;
  }
  const processValue = process.env[key as string];
  return processValue && processValue.length > 0 ? processValue : undefined;
}
