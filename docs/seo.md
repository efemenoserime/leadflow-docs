# SEO

LeadFlow includes basic SEO output so a site is useful before any SEO plugin is installed.

## Built-in output

LeadFlow provides:

- page titles;
- meta descriptions;
- canonical URLs;
- Open Graph and Twitter/X sharing tags;
- LocalBusiness and business profile data;
- Service structured data;
- breadcrumb structured data.

These are generated from the page content and **Business details**.

## Service SEO fields

When editing a service, you can set:

- **SEO title** — the title used for the service page when no SEO plugin overrides it.
- **Meta description** — the description used for search and sharing when no SEO plugin overrides it.

Use a clear, specific title and a short description that explains the service and the location you serve.

## Business details and schema

The structured address, hours, profile URLs, social profiles, price range, and currency in **LeadFlow → Business details** feed the business structured data. Keep these fields accurate and consistent with the public site.

## SEO plugins

LeadFlow detects common SEO plugins (Yoast SEO, Rank Math, All in One SEO, and The SEO Framework) and steps aside for titles, descriptions, and schema when one is active.

If you use one of those plugins, configure titles, descriptions, and schema in that plugin. Do not duplicate the same settings in both places.

## Search Console

You can add your Google Search Console verification code under **LeadFlow → Tracking**. The setting is optional and only outputs the verification meta tag when tracking is enabled.

WordPress publishes a sitemap at `/wp-sitemap.xml`. Submit it in Search Console after launch.

## Related

- [Business details](business-details.md)
- [Services](services.md)
- [Tracking and events](tracking.md)
- [Pages and navigation](pages-and-navigation.md)
