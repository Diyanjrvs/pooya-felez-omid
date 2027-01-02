# Pooya Felez Omid

[![Example checks](https://github.com/Diyanjrvs/pooya-felez-omid/actions/workflows/checks.yml/badge.svg)](https://github.com/Diyanjrvs/pooya-felez-omid/actions/workflows/checks.yml) · [Run locally](#run-locally) · [Changes](CHANGELOG.md) · [Contributing](CONTRIBUTING.md)
**Industrial supply · Multilingual website and B2B inquiries**

**[Preview a quote ↗](https://diyanjrvs.github.io/duora-studio/#quote)** · [استعلام چهارزبانه](https://diyanjrvs.github.io/duora-studio/#quote) · [Project board](https://github.com/users/Diyanjrvs/projects/1) · [Implementation notes](https://github.com/Diyanjrvs/pooya-felez-omid/issues/1) · [Diyan Manouchehri](https://github.com/Diyanjrvs)

[![Industrial catalog and quotation website](https://raw.githubusercontent.com/Diyanjrvs/Diyanjrvs/main/assets/pfo.jpg)](https://pfomid.com/)

[Live website](https://pfomid.com/) · [Design walkthrough](https://duoradesign.com/work/pooya-felez-omid.html)

## Does the pipe specification survive a language switch?

In the [hosted lab](https://diyanjrvs.github.io/duora-studio/#quote), enter **23**, preview the quote and switch languages using the selector inside the form. The result shows a localized count and unit. The [standalone example](index.html) in this repository prints the full specification and quantity on one line. The tests below run against that standalone example.

[Browser test](browser.test.mjs) · [Test runs and screenshots](https://github.com/Diyanjrvs/pooya-felez-omid/actions/workflows/checks.yml)

The browser test measures the rendered positions of `60.3` and `3.91` in both the label and the result at 390 and 1440 CSS pixels. It checks for horizontal overflow and submits six inputs with Enter in each language at both widths. Blank, `0`, `1.5` and `100000` must leave the result empty. `1` and `99999` must produce a fresh quote. Each successful run saves eight screenshots for 14 days.

With Chrome and Node.js 22 installed, run the following from the repository root.

```sh
npm install --no-save --ignore-scripts playwright-core@1.56.1
node browser.test.mjs
```

## December 2026 · Product search and procurement guides

[Search the product directory](https://pfomid.com/en/knowledge/index.html#range) · [دانشنامه فارسی](https://pfomid.com/knowledge/index.html) · [العربية](https://pfomid.com/ar/knowledge/index.html) · [کوردی](https://pfomid.com/ku/knowledge/index.html)

I grouped products by family so buyers can move from a material or grade to an enquiry. Each language includes 21 product pages and five guides.

| Buying decision | Guide |
| --- | --- |
| Specify pipe for an enquiry | [Steel pipes](https://pfomid.com/en/knowledge/steel-pipes.html) |
| Compare plate requirements | [Steel plates](https://pfomid.com/en/knowledge/steel-plates.html) |
| Identify a connection | [Flanges and fittings](https://pfomid.com/en/knowledge/flanges-fittings.html) |
| Review inspection documents | [Mill test certificates](https://pfomid.com/en/knowledge/mill-test-certificate.html) |
| Plan regional purchasing | [Iran and Iraq](https://pfomid.com/en/knowledge/steel-iran-iraq.html) |

I converted the logo and two section backgrounds to WebP, reducing their combined file size from 5.56 MB to 0.40 MB. The update also versions styles and scripts for browser caching and defers the map library.

<p dir="rtl">در نسخهٔ جدید، خریدار می‌تواند بین گروه‌های کالا جست‌وجو کند، راهنمای فنی مرتبط را بخواند و برای همان کالا استعلام بفرستد. این مسیر به فارسی، انگلیسی، عربی و کردی در دسترس است.</p>

## My role · Diyan Manouchehri

<a href="https://github.com/topics/html"><img src="https://raw.githubusercontent.com/github/explore/main/topics/html/html.png" width="32" height="32" alt="html" title="html"></a> &nbsp; <a href="https://github.com/topics/css"><img src="https://raw.githubusercontent.com/github/explore/main/topics/css/css.png" width="32" height="32" alt="css" title="css"></a> &nbsp; <a href="https://github.com/topics/javascript"><img src="https://raw.githubusercontent.com/github/explore/main/topics/javascript/javascript.png" width="32" height="32" alt="javascript" title="javascript"></a> &nbsp; <a href="https://github.com/topics/php"><img src="https://raw.githubusercontent.com/github/explore/main/topics/php/php.png" width="32" height="32" alt="php" title="php"></a> &nbsp; <a href="https://github.com/topics/python"><img src="https://raw.githubusercontent.com/github/explore/main/topics/python/python.png" width="32" height="32" alt="python" title="python"></a> &nbsp; <a href="https://github.com/topics/bash"><img src="https://raw.githubusercontent.com/github/explore/main/topics/bash/bash.png" width="32" height="32" alt="bash" title="bash"></a> &nbsp; <a href="https://github.com/topics/nodejs"><img src="https://raw.githubusercontent.com/github/explore/main/topics/nodejs/nodejs.png" width="32" height="32" alt="nodejs" title="nodejs"></a> &nbsp; <a href="https://github.com/topics/git"><img src="https://raw.githubusercontent.com/github/explore/main/topics/git/git.png" width="32" height="32" alt="git" title="git"></a>

I organized the site around three tasks. A buyer can find a material, send a technical request or review documentation. A supplier has a separate registration route. I defined those paths and worked across the interface, form processing and deployment.

| Area | My contribution |
| --- | --- |
| HTML & CSS | Built a 48-page release across Persian, English, Arabic and Kurdish. Adapted navigation, product pages, catalogs and forms for both reading directions. |
| JavaScript | Developed interactive product navigation, a Leaflet trade map, local clocks, supplier attachments and voice notes using browser audio recording. |
| PHP | Connected RFQs and supplier forms to input checks, upload validation, spam controls and email delivery. |
| Technical SEO | Added canonical URLs, language alternates, JSON-LD, an XML sitemap and crawler instructions. |
| Python, Bash & GitHub Actions | Used Python to check site files and Bash to prepare cPanel packages. The repository workflow also checks PHP syntax. These tools run during development and release. |
| Node.js | Tested the public preview with 32 language and quantity combinations. |

**Explore the code** · [Layout](style.css) · [Language switching](preview.js) · [Tests](preview.test.mjs) · [PHP quote line](rfq.php)

Run `php rfq.php` with PHP 8 for an offline example of a validated quote line. The four-language demo uses sample values and has no access to the live inbox.

<p dir="rtl">برای پویا فلز امید از طراحی صفحات چهارزبانه، کاتالوگ، نقشه و ساعت بازارها تا استعلام، ثبت تأمین‌کننده، پیوست و پیام صوتی کار کردم. بررسی فایل‌ها، سئوی فنی و آماده‌سازی نسخه قابل نصب روی هاست هم بخشی از کار بود.</p>

## A catalog for buyers and suppliers

A buyer needs a price for a particular material. A supplier wants to introduce a company and its documents. I separated those journeys so each visitor reaches a form that asks relevant questions.

| Visitor | Starting point | What travels with the request |
| --- | --- | --- |
| Buyer | Product range | Grade, standard, dimensions, quantity, destination and documents |
| Supplier | Cooperation center | Company details, field of activity and supporting files |

## Four languages, one specification

I designed the catalog and inquiry flow for Persian, English, Arabic and Kurdish. On a right-to-left page, a product standard like ASTM A106 Gr. B needs its own reading direction. I kept technical identifiers separate from the translated labels so a buyer can check the same specification across languages.

## Try the interface

Keep [style.css](style.css) and [preview.js](preview.js) beside [index.html](index.html) and open it locally. Switch between four languages, change the quantity and preview the request. This standalone HTML and JavaScript example keeps all input in the browser. The production backend stays private.

## Inside the RFQ preview

| Layer | Responsibility |
| --- | --- |
| Presentation | The selector sets `lang` and `dir` on the document. Persian, Arabic and Central Kurdish use RTL. |
| Product data | A single left-to-right `bdi` element holds the grade and dimensions. Switching languages only replaces labels. |
| Validation | HTML constrains the input. The preview handler independently checks the integer range 1–99,999. |
| Review | Editing quantity clears the old preview. Switching language preserves the current specification. |

### Reproduce the checks

Run `node preview.test.mjs` with Node.js 20+. The [test](preview.test.mjs) runs the page handlers against a minimal document fixture. Eight quantities across four languages give 32 cases, including empty input, fractions and both ends of the permitted range.

The handler tests also verify the initial English labels, the quantity label and preview button after each language switch, and cancellation of native submission. To check for stale results, the test replaces a valid quantity with an invalid one without firing an input event, then submits again.

For a visual check, enter 23, preview the line and switch to Persian. Read the grade, decimal point and multiplication sign in order. Change the quantity and check the old value disappears. The test exercises the handlers only. Text layout needs a browser check.

The live site supports detailed quote requests and partner registration. This example only previews a single line and sends no data.

<p dir="rtl">برای پویا فلز امید سایت چهارزبانه طراحی و پیاده‌سازی کردم. مسیر استعلام خریدار را از ثبت اطلاعات تأمین‌کننده جدا کردم تا مشخصات فنی هر درخواست برای تیم فروش روشن باشد.</p>

## Run locally

From a clean checkout, use Node.js 22 and PHP 8.2+. The commands use the standard libraries and sample inputs.

```sh
node preview.test.mjs
php -l rfq.php
php rfq.php
```

**Manual check** · Enter 23, switch from English to Persian and check that the grade and dimensions retain their order. Clear the quantity and verify that the previous result disappears.
