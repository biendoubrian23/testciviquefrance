import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * Toutes les pages publiques sont rendues au build : elles partent avec le déploiement, sans KV ni R2,
 * et sont servies sans réveiller le serveur Next (`enableCacheInterception`). Rien ne se régénère entre
 * deux déploiements : `/sitemap-news.xml`, seule adresse qui vieillit, est tenue à jour par
 * `cloudflare/worker.mjs`. Une page qui aurait besoin de `revalidate` demanderait un cache R2 ici.
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
