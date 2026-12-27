/**
 * Une fausse boîte aux lettres, sur son ordinateur : elle répond comme Brevo et garde les e-mails au lieu de les envoyer.
 *
 *   node scripts/boite-essai.mjs            puis BREVO_URL=http://127.0.0.1:4977 pour le site
 *
 * `GET /` : la liste. `GET /<n>` : l'e-mail tel qu'il s'affiche. `GET /tout` : tout, en JSON. `DELETE /` : vider.
 * N'écoute que cet ordinateur, n'envoie rien nulle part.
 */
import { createServer } from 'node:http';

const PORT = Number(process.env.PORT_BOITE ?? 4977);
const recus = [];
const refusees = new Set((process.env.REFUSEES ?? '').split(',').filter(Boolean));
const echapper = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://x');
  const rendre = (code, corps, type = 'application/json') => {
    res.writeHead(code, { 'content-type': `${type}; charset=utf-8` });
    res.end(type === 'application/json' ? JSON.stringify(corps) : corps);
  };
  if (req.method === 'POST' && pathname === '/smtp/email') {
    let texte = '';
    for await (const morceau of req) texte += morceau;
    recus.push({ n: recus.length + 1, recu: new Date().toISOString(), ...JSON.parse(texte) });
    return rendre(201, { messageId: `<essai-${recus.length}@local>` });
  }
  if (pathname === '/smtp/blockedContacts') return rendre(200, { contacts: [...refusees].map((email) => ({ email })) });
  if (req.method === 'DELETE') {
    recus.length = 0;
    return rendre(200, { ok: true });
  }
  if (pathname === '/tout') return rendre(200, recus);
  const un = recus[Number(pathname.slice(1)) - 1];
  if (un) return rendre(200, un.htmlContent, 'text/html');
  return rendre(200, `<!doctype html><meta charset="utf-8"><title>Boîte d'essai</title><ol>${recus.map((m) => `<li><a href="/${m.n}">${echapper(m.subject)}</a> à ${echapper(m.to[0].email)}</li>`).join('')}</ol>`, 'text/html');
}).listen(PORT, '127.0.0.1', () => console.log(`Boîte d'essai : http://127.0.0.1:${PORT}`));
