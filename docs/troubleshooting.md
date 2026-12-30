# Troubleshooting

Use this guide for common setup and website-management issues.

## The Services page is missing

The Services page is a regular page with the slug `services`. Use **LeadFlow → Setup → Create required pages**, or create a page and set its slug to `services`.

## A service shows only its title

Check that the service is published and has an excerpt or body content. An empty service may only show its title. Confirm that permalinks use **Post name**, then save the permalink settings again.

## Quote form submissions are not appearing

1. Open **Leads** in the admin menu.
2. Confirm the form was submitted on the correct page.
3. Check that caching is not serving an old form page with an expired security token.
4. Check whether rate limiting or Cloudflare Turnstile blocked the request.
5. Check the lead’s notification status and your mail configuration.

## The business notification email did not arrive

The lead is stored before the email is sent.

1. Confirm the recipient under **LeadFlow → Business details → Notification email**.
2. Check the site’s mail path or SMTP plugin.
3. With LeadFlow Pro, open **LeadFlow → Email delivery**, review the provider settings, and send a test email.
4. Check SPF, DKIM, DMARC, and the provider dashboard.
5. With LeadFlow Pro, open the lead and use **Retry notification**.

See [Email delivery (Pro)](email-delivery/index.md).

## Tracking events are not appearing

- Confirm **Enable tracking** is on.
- Check that the provider IDs are entered correctly.
- If **Require consent** is on, confirm consent has been granted.
- Disable cache or test in a private browser window.
- Confirm you are clicking the live element, not an editor preview.

See [Tracking and events](tracking.md).

## A style change did not update the page

Changing the style variation does not rewrite saved page content. Clear the cache, then review the page in the Site Editor. If you want the newest pattern layout, rebuild the page from the current patterns.

See [Theme styles](style-variations.md).

## A child theme will not activate

- Confirm the child theme’s `style.css` contains `Template: leadflow`.
- Confirm LeadFlow is installed and activated before activating the child.
- Download the starter again if the file is incomplete.

See [Use a child theme](child-theme.md).

## The client cannot access a screen

The **Client Administrator** role can edit pages, posts, and media but cannot manage plugins, themes, tools, settings, the Site Editor, LeadFlow settings, or leads. Use an administrator account for those tasks.

See [Agency settings and client handoff](agency-and-client-handoff.md).

## Still stuck?

See [Support](support.md).
