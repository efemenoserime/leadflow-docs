# Getting started

This guide covers a full LeadFlow setup from a fresh WordPress install.

## Requirements

- WordPress 6.6+
- PHP 8.0+
- LeadFlow theme and LeadFlow Core plugin
- A working mail path if you want lead notifications
- Optional: LeadFlow Pro for managed email provider delivery

## 1. Install

1. Upload and activate **LeadFlow Core** (`leadflow-core`).
2. Upload and activate **LeadFlow** (`leadflow`).
3. For a branded site, create and activate a child theme — see [Use a child theme](child-theme.md).
4. Optional: install and activate **LeadFlow Pro** for managed email provider delivery.

## 2. Run the setup guide

On first login to the WordPress Dashboard, the LeadFlow setup guide opens automatically. Follow its steps or click **Skip for now**. You can reopen it at any time from **LeadFlow Setup Guide** in the admin bar, or from **LeadFlow → Setup**.

## 3. Basic configuration

1. **Settings → Permalinks** → **Post name** → Save.
2. **LeadFlow → Business details** — phone, email, address, hours, and social profiles.
3. **Appearance → Editor → Styles** — choose Studio (default), Calm Professional, Bold Local, After Hours, or Coastal.
4. **LeadFlow → Setup → Create required pages** — creates Services, About, Contact, and Privacy pages.
5. Add at least one **Service** under **Services → Add New**.
6. Review the **Home** page and navigation.

For details on each screen, see:

- [Business details](business-details.md)
- [Services](services.md)
- [Pages and navigation](pages-and-navigation.md)

## 4. Quote form

- The form stores every submission under **Leads** in the WordPress admin even if email fails. See [Leads](leads.md).
- Add an excerpt/description to each service so service cards show a summary.
- If you use another form plugin, pass its ID via `[leadflow_quote_form id="123"]`.

## 5. Tracking and measurement (optional)

Open **LeadFlow → Tracking** to add:

- Google Tag Manager
- GA4
- Meta Pixel
- Google Ads conversion
- TikTok, LinkedIn, Pinterest pixels
- Google Search Console verification

Tracking is off until you enable it. Every current theme interaction has a configurable event name and destination. See [Tracking and events](tracking.md).

## 6. Launch checklist

- [ ] Business details completed
- [ ] Services published
- [ ] Services, About, Contact, Privacy pages exist
- [ ] Style variation chosen and tested on mobile
- [ ] Quote form tested; lead stored
- [ ] Email path tested (site mail or Pro provider)
- [ ] Tracking enabled and events verified
- [ ] Social links checked
- [ ] Child theme changes committed to the client repo

## Next steps

- [Manage leads](leads.md)
- [Manage pages, menus and the header/footer](pages-and-navigation.md)
- [Configure business details](business-details.md)
- [Review SEO settings](seo.md)
- [Review the troubleshooting guide](troubleshooting.md)
