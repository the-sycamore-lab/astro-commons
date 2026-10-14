# Plumbing brochure-site research

Five established, independent plumbing companies were surveyed (homepage + 1–2 inner pages each) to decide what this template should include. Surveyed October 2026.

| Company | Market | Notable patterns |
| --- | --- | --- |
| Len The Plumber (lentheplumber.com) | Baltimore / Mid-Atlantic, US | Utility bar (same day, hiring, coupons, schedule online); category cards listing sub-services; coupons page; whole-home service plan; license numbers in footer |
| Gene Johnson Plumbing (genejohnsonplumbing.com) | Seattle, US, since 1976 | Promo strip above header; request form in the hero; ~30 coupons; "Gene's Club" membership |
| Pimlico Plumbers (pimlicoplumbers.com) | London, UK, since 1979 | 24h top bar; one-field "I need help with…" hero form; postcode checker; Trustpilot carousel |
| Fallon Solutions (fallonsolutions.com.au) | Brisbane, AU | Offer code in hero; 4-step booking-process explainer; on-time guarantee; finance; service plans |
| Lewis MacLean Plumbing & Heating (lewismaclean.com) | Langley, BC, CA, 60+ yrs | Simplest site: utility bar, truck photo hero, service cards, town list, detailed contact form |

## Must-haves (on every site)

- Click-to-call phone in the header, repeated down the page and in the footer
- 24/7 / emergency messaging with its own band
- "Book online" / "Request service" button beside the phone
- Years in business stated prominently
- Service categories → service pages
- Star rating with source + testimonials
- Guarantee language (workmanship warranty, upfront pricing)
- Service-area list or pages
- Dense footer: address, phone, hours, service links, licence numbers, legal links
- Accreditation / affiliation badges

## Common but optional

Coupons (4/5), maintenance membership (3/5), financing (3/5), FAQ, blog, stats, careers, community/charity, postcode checker, SMS widget. None had a visible live-chat widget.

## Layout variants observed → template components

| Observed | Component |
| --- | --- |
| Utility bar + main header | `UtilityHeader` |
| Promo strip + single sticky row | `PromoHeader` |
| Headline + phone/book buttons, no form | `HeroLiverySection` |
| Headline + full inline form | `HeroFormSection` |
| One-field "what do you need?" start | `HeroPickerSection` |
| Icon/image service cards | `ServicesCardsSection` |
| Category cards listing sub-services | `ServicesCategoriesSection` |
| (typographic list, for service hub pages) | `ServicesIndexSection` |
| Aggregate score + featured quotes | `ReviewsSpotlightSection` |
| Review wall | `ReviewsGridSection` |
| Emergency CTA band | `CtaEmergencySection` |
| Urgent vs. can-wait split | `CtaSplitSection` |

## Typical request-form fields

Name, phone, email, street address, ZIP, service type, preferred date + time window, description, SMS consent, honeypot. Minimal (hero) version: service + ZIP, or name/phone/ZIP/service/details.
