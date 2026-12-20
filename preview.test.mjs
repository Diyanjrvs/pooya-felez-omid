// Exercise the inline handlers with a minimal DOM fixture. Layout needs a browser.
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const spec = html.match(/<bdi dir="ltr">([^<]+)<\/bdi>/)[1];
const controls = { select: { value: 'en' }, bdi: { textContent: spec } };
const document = { documentElement: {}, querySelector: key => controls[key] ??= {} };
runInNewContext(readFileSync(new URL('./preview.js', import.meta.url), 'utf8'), { document });
const submit = () => controls.form.onsubmit({ preventDefault() {} });
for (const qty of [1, 23, 99999, 0, -3, 1.5, 100000, NaN]) {
  controls.input.valueAsNumber = qty;
  controls.input.oninput();
  assert.equal(controls.output.textContent, '');
  submit();
  for (const locale of ['fa', 'ar', 'ckb', 'en']) {
    controls.select.value = locale;
    controls.select.onchange();
    assert.equal(document.documentElement.lang, locale);
    assert.equal(document.documentElement.dir, locale === 'en' ? 'ltr' : 'rtl');
    assert.equal(controls.output.textContent, [1, 23, 99999].includes(qty) ? spec + ' × ' + qty : '');
    assert.ok(controls.label.textContent);
  }
}
console.log('32 quantity and language combinations passed');
