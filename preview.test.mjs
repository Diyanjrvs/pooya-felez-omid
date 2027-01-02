// Exercise the inline handlers with a minimal DOM fixture. Layout needs a browser.
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const spec = html.match(/<bdi dir="ltr">([^<]+)<\/bdi>/)[1];
const controls = { select: { value: 'en' }, bdi: { textContent: spec } };
const document = { documentElement: {}, querySelector: key => controls[key] ??= {} };
runInNewContext(readFileSync(new URL('./preview.js', import.meta.url), 'utf8'), { document });
// A nonempty label can still belong to the previous language.
const expectedControls = {
  en: ['Quantity', 'Preview'],
  fa: ['تعداد', 'پیش‌نمایش'],
  ar: ['الكمية', 'معاينة'],
  ckb: ['ژمارە', 'پێشبینین']
};
function checkLanguage(locale) {
  assert.equal(document.documentElement.lang, locale);
  assert.equal(document.documentElement.dir, locale === 'en' ? 'ltr' : 'rtl');
  const [quantity, preview] = expectedControls[locale];
  assert.equal(controls.label.textContent, quantity, locale + ' quantity label');
  assert.equal(controls.button.textContent, preview, locale + ' preview button');
}
checkLanguage('en');

function submit() {
  const event = new Event('submit', { cancelable: true });
  controls.form.onsubmit(event);
  assert.ok(event.defaultPrevented, 'Preview must cancel native form submission');
}
for (const qty of [1, 23, 99999, 0, -3, 1.5, 100000, NaN]) {
  controls.input.valueAsNumber = qty;
  controls.input.oninput();
  assert.equal(controls.output.textContent, '');
  submit();
  for (const locale of ['fa', 'ar', 'ckb', 'en']) {
    controls.select.value = locale;
    controls.select.onchange();
    checkLanguage(locale);
    assert.equal(controls.output.textContent, [1, 23, 99999].includes(qty) ? spec + ' × ' + qty : '');
  }
}
// Programmatic edits do not fire input. A rejected submit must clear the old quote.
controls.input.valueAsNumber = 23;
submit();
assert.equal(controls.output.textContent, spec + ' × 23');
controls.input.valueAsNumber = NaN;
submit();
assert.equal(controls.output.textContent, '', 'Stale quote after invalid submission');

console.log('32 quantity and language combinations and preview submission checks passed');
