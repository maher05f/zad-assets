/* محرك للتجربة المحلية فقط: لا شبكة ولا مفتاح. يعيد نصًا بحروف اللغة يحفظ الأرقام وﷺ، ويُفشل ما يُطلب إفشاله في FAKE_FAIL. */
const WORD = { ur: 'ترجمہ ہے', fa: 'ترجمه می‌شود گپ', ckb: 'وەرگێڕان ێ', bn: 'অনুবাদ', hi: 'अनुवाद', ru: 'перевод', 'zh-CN': '翻译内容', ku: 'wergerandin êş' };
export async function translate({ langs, fields }) {
  const fail = (process.env.FAKE_FAIL || '').split(','), bad = (process.env.FAKE_BAD || '').split(',');
  if (langs.some(l => fail.includes(l))) throw new Error('429');
  return Object.fromEntries(langs.map(l => [l, Object.fromEntries(Object.entries(fields).map(([p, t]) => {
    const keep = (t.match(/[0-9٠-٩][0-9٠-٩.,٬٫]*\+?|ﷺ/g) || []).join(' ');
    return [p, `${WORD[l] || 'translation'} ${l === 'en' ? 'en' : ''}${bad.includes(l) ? '777' : keep}`.trim()];
  }))]));
}
