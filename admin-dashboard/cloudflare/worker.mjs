/** L'entrée du Worker `testcivique-admin` : le tableau de bord construit par OpenNext. */
import siteNext from '../.open-next/worker.js';
import { habiller } from '../../cloudflare/commun.mjs';

export default {
  async fetch(request, env, ctx) {
    return habiller(request, await siteNext.fetch(request, env, ctx));
  },
};
