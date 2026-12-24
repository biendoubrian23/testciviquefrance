import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * Tout est calculé à la demande, sauf /login, /analytics et /parametres, rendues au build. Elles sont
 * servies après le middleware (donc après le contrôle de session), depuis un dossier que Cloudflare
 * ne sert jamais au public (`cdn-cgi/`).
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
