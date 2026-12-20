const translations = {
  en: ['Request a quote', 'Pipe', 'Quantity', 'Preview'],
  fa: ['استعلام قیمت', 'لوله', 'تعداد', 'پیش‌نمایش'],
  ar: ['طلب عرض سعر', 'أنبوب', 'الكمية', 'معاينة'],
  ckb: ['داواکاریی نرخ', 'بۆری', 'ژمارە', 'پێشبینین']
};
const find = selector => document.querySelector(selector);
function translate() {
  const locale = find('select').value;
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === 'en' ? 'ltr' : 'rtl';
  ['h1','span','label','button'].forEach((tag, i) => {
    find(tag).textContent = translations[locale][i];
  });
}
find('select').onchange = translate;
find('input').oninput = () => { find('output').textContent = ''; };
find('form').onsubmit = event => {
  event.preventDefault();
  const quantity = find('input').valueAsNumber;
  find('output').textContent = '';
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99999) return;
  find('output').textContent = find('bdi').textContent + ' × ' + quantity;
};
translate();
