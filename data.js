import { put, list } from '@vercel/blob';
const PASS = process.env.SITE_PASSWORD || '2012';
const ADMIN = (process.env.ADMIN_ID || 'admin') + ':' + (process.env.ADMIN_PASS || '123');
const DEFAULT = {
  note: 'Happy to have you in my life. Every day with you is my favourite scene. ❤️',
  boy: 'Your Name', girl: 'Sumanvi', movie: '',
  credits: 'Directed by|God\nBoyfriend|[BOY]\nGirlfriend|[GIRL]\nWritten by|Fate & destiny\nProduced by|Patience & support\nDirector of photography|Our camera rolls\nLocation|Our fav location\nChief editor|Our favorite memories\nSoundtrack|Melodies of us\nExecutive producers|Shared future plans\nTechnical advisor|Honest communication\nCatering by|Midnight cravings\nSpecial thanks|Mom & Dad',
  months: [{ name: '1st Month', items: [] }, { name: '2nd Month', items: [] }, { name: '3rd Month', items: [] }]
};
export default async function handler(req, res) {
  const isAdmin = req.headers['x-admin'] === ADMIN;
  try {
    if (req.method === 'PUT') {
      if (!isAdmin) return res.status(401).json({ error: 'admin only' });
      await put('content.json', JSON.stringify(req.body), { access: 'public', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json', cacheControlMaxAge: 0 });
      return res.json({ ok: true });
    }
    if (req.headers['x-pass'] !== PASS && !isAdmin) return res.status(401).json({ error: 'wrong password' });
    const { blobs } = await list({ prefix: 'content.json' });
    const d = blobs[0] ? await (await fetch(blobs[0].url + '?t=' + Date.now())).json() : DEFAULT;
    res.json({ ...d, isAdmin });
  } catch (e) { res.status(500).json({ error: e.message }); }
}
