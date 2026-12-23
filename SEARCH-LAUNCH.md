# RupeeUncle search launch

## Release

The website is built entirely from the files in `client`. There is no database or admin area. Contact form messages are emailed by one small function, `client/api/contact.js`, which Vercel runs at `/api/contact`.

1. Set up the contact form. Until this is done, messages go through [FormSubmit](https://formsubmit.co) to the address in `client/src/config.ts`. In the Google Account that should send the messages, turn on 2-Step Verification and create an [app password](https://myaccount.google.com/apppasswords). In Vercel, open the website's project, then Settings, then Environment Variables. Add these for Production and Preview:
   - `SMTP_USER`: the Gmail address.
   - `SMTP_PASS`: the app password. Don't put it in the code.
   - `CONTACT_RECEIVER_EMAIL`: only if messages should go to a different address.
2. Deploy `client`. Use Node 22.18 or newer. `VITE_API_URL` can go.
3. Send a message through the contact form on the live site and check that it arrives. If it doesn't, look for "Contact message not sent" in the project's logs on Vercel. Changing the Google password cancels app passwords, so make a new one afterwards. The old `server` project on Vercel is no longer used. Once messages arrive this way, delete `client/src/config.ts`, `sendWithFormSubmit` in `client/src/utils/sendMessage.ts` and the FormSubmit line in the privacy policy.
4. Check [robots.txt](https://www.rupeeuncle.com/robots.txt) and [sitemap.xml](https://www.rupeeuncle.com/sitemap.xml). A made-up address should return HTTP 404.
5. Paste a few page addresses into the [Facebook sharing debugger](https://developers.facebook.com/tools/debug/) and the [LinkedIn post inspector](https://www.linkedin.com/post-inspector/). They refresh old previews. The images are drawn by `client/src/previewCard.tsx` during the build.
6. Keep `client/public/googledd32ff1983e4b274.html`. It proves to Google that the site is yours. Submit `https://www.rupeeuncle.com/sitemap.xml` to the verified property in [Google Search Console](https://search.google.com/search-console).

## Changing content

- **Guides, tips and book summaries:** each is one file in `client/src/data/blogPosts/notes/`. The file name is the web address. To add one, copy a file, change the text and add its name to a topic in `topics.ts`. `noteIndex.ts` is written for you by `npm run dev`, `npm test` and `npm run build`.
- **Articles in HTML:** `client/src/data/blogPosts/samplePosts.ts`.
- **Calculators:** follow the steps in `client/src/engine/formulaRegistry.ts`.

Run `npm test` and `npm run build` in `client` after a change. The build stops if a link is broken.

## Rates to review

- **Every quarter:** the NSC, KVP, SCSS and Post Office MIS rates in `client/src/data/calculatorConfigs/moreConfigs.ts`, and the rates in the guides `epf-ppf-and-nps`, `post-office-savings-schemes`, `what-is-a-fixed-deposit`, `types-of-life-insurance` and `what-the-rbi-and-repo-rate-do`. They are set for October to December 2026.
- **After each Budget:** `client/src/engine/formulas/newRegimeTax.ts`, `oldVsNewRegime.ts`, the capital gains calculators, and the guides under Tax, Tips, Forex, plus `futures-and-options`, `what-is-cryptocurrency` and `ways-to-invest-in-gold`.
- **When the rules change:** the insurance guides. Motor policies changed on 15 December 2026.

## Measurement

Record the launch date. Save the previous 28 days of Search Console clicks, impressions and click-through rate by page, query and device. Compare with the first full 28 days after launch, then compare again after another month. Check seasonal changes before attributing results to the release.

| Question | What to check |
| --- | --- |
| Are pages showing up in search? | Search Console indexing report and impressions for calculator and category URLs |
| Do visitors choose the result? | Clicks and click-through rate at comparable search positions, split by device |
| Do visitors use the tools? | In [Google Analytics](https://analytics.google.com/), compare users who trigger `calculator_used` with visitors to each calculator |
| Which pages encourage further activity? | Check `search_result_selected`, `report_download` and `share`. A share event records a successful copy, not a confirmed recipient visit. |

Analytics runs on www.rupeeuncle.com only. Check a single production visit in Realtime, including navigation between pages. Verify page views are recorded once per navigation before using counts to report growth. Custom events use the calculator slug or destination path, without typed financial values or search terms.

## Editorial follow-up

Review the financial year, rate assumptions and exceptions on the tax and savings tools before promoting them as current. The salary tax tools use the FY 2026–27 rates, which are the same as for FY 2025–26. The HRA calculator uses the eight 50% cities in [Rule 279](https://wm.incometaxindia.gov.in/web/guest/w/rule-279-1). Check the [Income Tax Department’s salaried individual guide](https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1), [advance tax threshold](https://www.incometaxindia.gov.in/hi/w/section-208-63) and [instalment schedule](https://wmstatic-prd.incometaxindia.gov.in/web/guest/w/section-408-6) for the applicable year.

Choose the next guide from queries that already have impressions. Pair each question with a worked example and a prefilled calculator link. For example, compare a flat SIP with an annual step-up using the same starting contribution and time horizon. Recheck the worked numbers when formulas change.
