/* تشغّله GitHub Actions عند حدث news-translate. يقرأ الطلب من الحدث، ويكتب ترجمة كل لغة في ملف وحدها على الفرع news-translations:
   jobs/<job>/<lang>.json. اللوحة تنتظر هذه الملفات وتفحصها قبل أن تقبلها، ولا يقرؤها التطبيق أبدًا.
   الطلب: { job, fields: { path: text }, need: { lang: [أرقام الحقول] }, terms: { lang: { عربي: مقابله } } } */
import { readFileSync } from 'node:fs';

const LANG = /^[a-z]{2,3}(-[A-Z]{2})?$/, JOB = /^[a-z0-9-]{8,60}$/, TOGETHER = 4;
export function readJob(p) {
  if (!p || !JOB.test(p.job || '') || !p.fields || !p.need) throw new Error('طلب غير صالح');
  const paths = Object.keys(p.fields);
  if (!paths.length || paths.length > 200 || Object.values(p.fields).some(t => typeof t !== 'string')) throw new Error('حقول غير صالحة');
  const need = Object.entries(p.need).filter(([l, i]) => LANG.test(l) && Array.isArray(i)).map(([l, i]) => [l, i.map(k => paths[k]).filter(Boolean)]).filter(([, x]) => x.length);
  return { job: p.job, fields: p.fields, need, terms: p.terms || {} };
}
/* اللغات التي تحتاج الحقول نفسها تُطلب معًا: أربع لغات في الطلب الواحد، لأن الحد المجاني على عدد الطلبات */
export function batches(need) {
  const same = new Map();
  for (const [l, x] of need) { const k = x.join('\n'); if (!same.has(k)) same.set(k, []); same.get(k).push([l, x]); }
  return [...same.values()].flatMap(g => { const out = []; for (let i = 0; i < g.length; i += TOGETHER) out.push({ langs: g.slice(i, i + TOGETHER).map(([l]) => l), paths: g[0][1] }); return out; });
}
export async function run(payload, engine, save) {
  const { job, fields, need, terms } = readJob(payload);
  const some = paths => Object.fromEntries(paths.map(p => [p, fields[p]]));
  for (const b of batches(need)) {
    let got = {};
    try { got = await engine.translate({ langs: b.langs, fields: some(b.paths), terms }); } catch (e) {
      console.log(`${b.langs.join(' ')}: ${e.message}`);
      for (const l of b.langs) { try { Object.assign(got, await engine.translate({ langs: [l], fields: some(b.paths), terms })); } catch (x) { console.log(`${l}: ${x.message}`); } }
    }
    for (const l of b.langs) await save(job, l, got[l] && Object.keys(got[l]).length ? { fields: got[l] } : { failed: true });
  }
}
/* كتابة ملف على فرع جانبي في المستودع نفسه */
export function github({ api, repo, token, branch = 'news-translations' }) {
  const H = { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
  const call = async (path, o = {}) => { const r = await fetch(`${api}/repos/${repo}${path}`, { ...o, headers: H }); return { ok: r.ok, status: r.status, body: await r.json().catch(() => ({})) }; };
  let ready = null;
  const makeBranch = async () => {
    if ((await call(`/git/ref/heads/${branch}`)).ok) return;
    const base = (await call('')).body.default_branch, sha = (await call(`/git/ref/heads/${base}`)).body.object?.sha;
    await call('/git/refs', { method: 'POST', body: JSON.stringify({ ref: `refs/heads/${branch}`, sha }) });
  };
  return async (job, lang, value) => {
    await (ready ||= makeBranch());
    const r = await call(`/contents/jobs/${job}/${lang}.json`, { method: 'PUT', body: JSON.stringify({ branch, message: `ترجمة ${lang}`, content: Buffer.from(JSON.stringify({ job, lang, ...value })).toString('base64') }) });
    if (!r.ok) throw new Error(`كتابة ${lang}: ${r.status}`);
    console.log(`${lang}: ${value.failed ? 'فشلت' : 'جاهزة'}`);
  };
}
if (process.argv[1]?.replace(/\\/g, '/').endsWith('news-translate/run.mjs')) {
  const name = process.env.ENGINE || 'gemini';
  if (!/^[a-z]+$/.test(name)) throw new Error('محرك غير معروف');
  if (name === 'gemini' && !process.env.GEMINI_API_KEY) throw new Error('السر GEMINI_API_KEY غير موجود في إعدادات المستودع');
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
  await run(event.client_payload, await import(`./engines/${name}.mjs`), github({ api: process.env.GITHUB_API_URL, repo: process.env.GITHUB_REPOSITORY, token: process.env.GITHUB_TOKEN }));
}
