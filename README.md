# Pooya Felez Omid
**Industrial supply · Multilingual website and B2B inquiries**

[Project board](https://github.com/users/Diyanjrvs/projects/1) · [Implementation notes](https://github.com/Diyanjrvs/pooya-felez-omid/issues/1) · [Diyan Manouchehri](https://github.com/Diyanjrvs)

[![Industrial catalog and quotation website](https://raw.githubusercontent.com/Diyanjrvs/Diyanjrvs/main/assets/pfo.jpg)](https://pfomid.com/)

[Live website](https://pfomid.com/) · [Design walkthrough](https://duoradesign.com/work/pooya-felez-omid.html)

## A catalog for buyers and suppliers

A buyer needs a price for a particular material. A supplier wants to introduce a company and its documents. I separated those journeys so each visitor reaches a form that asks relevant questions.

| Visitor | Starting point | What travels with the request |
| --- | --- | --- |
| Buyer | Product range | Grade, standard, dimensions, quantity, destination and documents |
| Supplier | Cooperation center | Company details, field of activity and supporting files |

## Four languages, one specification

I designed the catalog and inquiry flow for Persian, English, Arabic and Kurdish. On a right-to-left page, a product standard like ASTM A106 Gr. B needs its own reading direction. I kept technical identifiers separate from the translated labels so a buyer can check the same specification across languages.

## Try the interface

Open [index.html](index.html) locally. Switch between four languages, change the quantity and preview the request. This standalone HTML and JavaScript example keeps all input in the browser. The production backend stays private.

## Inside the RFQ preview

| Layer | Responsibility |
| --- | --- |
| Presentation | The selector sets `lang` and `dir` on the document. Persian, Arabic and Central Kurdish use RTL. |
| Product data | A single left-to-right `bdi` element holds the grade and dimensions. Switching languages only replaces labels. |
| Validation | HTML constrains the input. The preview handler independently checks the integer range 1–99,999. |
| Review | Editing quantity clears the old preview. Switching language preserves the current specification. |

### Reproduce the checks

Run `node preview.test.mjs` with Node.js 20+. The [test](preview.test.mjs) runs the page handlers against a minimal document fixture. Eight quantities across four languages give 32 cases, including empty input, fractions and both ends of the permitted range.

For a visual check, enter 23, preview the line and switch to Persian. Read the grade, decimal point and multiplication sign in order. Change the quantity and check the old value disappears. The test exercises the handlers only. Text layout needs a browser check.

The live site supports detailed quote requests and partner registration. This example only previews a single line and sends no data.

<p dir="rtl">برای پویا فلز امید سایت چهارزبانه طراحی و پیاده‌سازی کردم. مسیر استعلام خریدار را از ثبت اطلاعات تأمین‌کننده جدا کردم تا مشخصات فنی هر درخواست برای تیم فروش روشن باشد.</p>
