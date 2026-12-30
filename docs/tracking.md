# Tracking and events

LeadFlow can load optional analytics tags and map theme interactions to events without editing code.

## Open the screen

Go to **LeadFlow → Tracking**. Nothing loads until **Enable tracking** is checked and at least one provider ID is configured.

## Providers

- Google Tag Manager
- GA4 measurement ID
- Meta Pixel ID
- Google Ads conversion ID and label
- TikTok Pixel ID
- LinkedIn Insight Partner ID
- Pinterest Tag ID
- Google Search Console verification code

For Google Ads, add the conversion label so the success event can fire the conversion.

## Default interactions

Every current theme interaction is pre-mapped, including:

- page view;
- quote/contact form start, submit, success, and error;
- phone link clicks;
- WhatsApp link clicks;
- email link clicks;
- booking link clicks;
- header quote CTA, hero/footer CTAs, service links, pricing plan links;
- FAQ item opens;
- navigation, social, outbound, and search interactions.

For each row you can:

- enable or disable it;
- rename the event;
- choose GTM, GA4, Meta, and Google Ads destinations;
- set the Meta standard event (for example `Lead`, `Contact`, `Schedule`).

## Consent

Enable **Require consent** if providers should wait until your consent tool has recorded consent. You may need developer help to connect your consent banner. Otherwise, leave tracking disabled until you are ready.

## If events are not appearing

- Confirm **Enable tracking** is on.
- Check that at least one provider ID is entered.
- If **Require consent** is on, confirm your consent tool has granted consent.
- Confirm you are clicking the element in a private browser session rather than the admin preview.

See [Troubleshooting](troubleshooting.md) for more help.
