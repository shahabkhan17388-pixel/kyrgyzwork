# Maintaining Kyrgyz Work

The repository root remains the GitHub Pages document root. HTML, JavaScript, CSS, WebP images and the sitemap are served directly. No Python runtime, application database or translation service is needed on the server.

## Editing and checks

Edit the topic files here and the shared renderer in `build.py`. A blank line separates records. Each translatable field has an English, Russian and Urdu value separated by vertical bars. The first line contains the permanent topic key. For trades it also includes the industry and image key. Keep content in these files editorially controlled. The renderer takes trusted markup from templates and does not read visitor data.

Run from the repository root with Python 3.10 or later.

```sh
python _src/build.py
python _src/check.py
python _src/browser_test.py
```

Commit the generated HTML and sitemap together with the source. Do not edit individual rendered pages by hand. The browser suite additionally needs Playwright for Python and Chromium. It intercepts all requests, maps production URLs to local files and substitutes empty analytics and WhatsApp responses. Run with `--pages` for the viewport and form sweep or `--controls` for interactions. The calculator tests use a fixed date in December 2026.

The 68 pre-change HTML addresses in `routes.txt` are required output. English remains at the established root addresses. Russian and Urdu have their own URLs, including the original overview and translated excavator paths. No page move requires an HTTP redirect in this release. Old overview and library fragments are handled in navigation.js because a browser does not send URL fragments to the server. Any future path change needs an HTTP 301 at a hosting layer that supports redirects.

## Findings and release checks

The original inventory had 68 pages. Only 25 declared alternate language links, 56 had structured data and 30 used the partial locale mechanism. Several pages shared mixed-language templates, different calculators used different assumptions, and duplicate styles and navigation handlers loaded on different page families. A separate live crawl stopped at its 50-page limit. It flagged duplicate descriptions on two pages, ten long titles, four long descriptions and one page with little content. The mobile homepage lab run measured 4.19 seconds to the largest visible element. The about page recorded 0.188 layout shift. These are measurements of the previous release.

The new build uses a shared header, route map, calculator, form handling and static metadata. Checks cover title and description uniqueness, heading order, image alternatives, canonical and reciprocal language links, sitemap correspondence, structured data, crawl paths, fragments, local files and legacy addresses. The review covers known public pages and the local build. Search rankings, field performance, delivery of external messages and the availability of external agencies cannot be established by a local test.

- Review Russian business vocabulary and Urdu reading flow with native speakers before publication. Validate the privacy and terms copy against actual handling of WhatsApp enquiries, data retention and applicable consent requirements.
- Confirm the current text of the Kyrgyz Code of Offences, Article 431, before presenting any fine as payable. On 19 December 2026 (Bishkek), the published Article 431 text on Zakon.kg and the government briefing reported by Kabar agreed on the five individual overstay bands. The ministry registry could not be accessed directly. Show estimates only. A notice or invoice entered by the visitor overrides the corresponding estimate.
- The Indian embassy advisory linked on the page describes the 2026 exit schedule. The calculator asks for confirmation on ambiguous dates and labels the amounts as historical and withholds the total after 31 December 2026 unless both charges are supplied. The conversion uses the dated NBKR 19 December 2026 reference rate, not a live quote. Update the rate in calc.js and the calculator copy and tests together. Run python _src/browser_test.py --calculators to verify each language and entry page. Recheck the applicable rules, current filing office, transitional dates, duties, special-sector eligibility and review times with the Kyrgyz authorities. Update source dates only after checking. Use invoice amounts and individual payroll rates where no current general figure is supported.
- No opening has been confirmed. Trade pages describe skills and accept enquiries. Add job-specific structured data only on a confirmed vacancy with a real employer, location, dates, application details and expiry handling. Remove or expire it when recruitment closes. The current tests disallow vacancy markup until that workflow exists.
- Illustrative imagery is inherited from the existing design. Replace it with authorised workplace photography when available. Do not imply that illustrated individuals are employees.
- After publication, submit the existing sitemap URL in Search Console and Yandex Webmaster, inspect representative locale pairs, and measure live mobile performance. Check analytics DebugView with non-personal test actions before relying on conversion counts.

## Analytics and enquiries

The existing Google Analytics measurement ID is retained on the production host. Use GA4's country and session source or medium dimensions to review organic traffic, with the landing page and content_language. Event metadata includes content_group. Register these event parameters in the property as needed.

| Event | Interpretation |
| --- | --- |
| whatsapp_draft | A visitor requested a draft from a valid form. One event per attempt, grouped by lead_type (worker, employer or contact) and form_language. |
| whatsapp_click | A direct WhatsApp link was clicked outside a form submission. |
| language_select | Deliberate language choice. |
| calculator_use | Calculation mode only. |
| recruitment_category_view | Trade or employer industry viewed. |

The tracking code sends the pathname and language without form values, drafts, amounts, phone numbers, search parameters or documents. The site cannot observe whether a message was sent or received. The form prepares a WhatsApp message on the visitor’s device. The recipient and WhatsApp receive the relevant information through that service. Do not request sensitive documents through these forms.

A draft is not a confirmed enquiry. Do not count GA4 automatic form interactions or outbound clicks as received messages. Use separate WhatsApp Business labels for received requests, confirmed hiring needs and worker registrations. Review aggregate weekly counts without exporting personal data to analytics. A confirmed hiring need includes trade, number, location and viable terms.
