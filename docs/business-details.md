# Business details

**LeadFlow → Business details** stores the contact, location, social and privacy information used across the site. The same screen is also available under **Settings → Business details**.

Update these values once. The header, contact sections, footer, quote form notifications, and structured data read from the same settings.

## Contact details

- **Country code** — the dialing prefix, for example `+1` or `+234`.
- **Phone number** — shown in the header, contact section, footer, and phone links.
- **Notification email** — receives new quote requests. Use an address you monitor.
- **Display address** — the address visitors see.

## Structured address

The structured address is used for schema and map-friendly data. It is separate from the display address.

- **Street**
- **City**
- **State / region**
- **Postal code**
- **Country code** — the two-letter code, for example `NG` or `US`.

If you leave a structured field empty, the display address is used where appropriate.

## Hours

- **Display hours** — human-readable, for example `Mon–Fri: 9:00 AM–5:00 PM`.
- **Schema.org hours** — machine-readable, for example `Mo-Fr 09:00-17:00`.

Use consistent values in both fields so visitors and search engines see the same hours.

## Online profiles and pricing

- **Profile URLs** — one URL per line. These are added to the business profile data.
- **Price range** — optional, for example `$$`.
- **Currency code** — the three-letter code, for example `USD` or `NGN`.

## Social profiles

Enter a full profile URL for each network you use, or leave it empty to hide its icon:

- Facebook
- Instagram
- X (Twitter)
- LinkedIn
- YouTube
- TikTok
- WhatsApp Business

For WhatsApp, enter the number with the country code and no spaces or plus sign.

## Lead privacy

- **Lead retention (days)** — delete stored leads older than this many days. `0` keeps leads indefinitely.
- **Delete data on uninstall** — removes leads, LeadFlow settings, and the Client Administrator role when LeadFlow Core is deleted. Services and pages are kept.

Choose a retention period that matches your privacy policy and business needs.

## Quote form security

The same page includes the **Quote form security** section. Enable Cloudflare Turnstile if you want an additional spam check on the quote form.

The Turnstile site key and secret key come from your Cloudflare account. Leave it disabled if you do not need it.

## Related

- [Services](services.md)
- [Leads](leads.md)
- [Privacy and data](privacy-and-data.md)
- [SEO](seo.md)
