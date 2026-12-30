# Leads

Every quote request is stored under **Leads** in the WordPress admin. A lead is saved before any notification email is sent, so you do not lose enquiries when email is delayed or misconfigured.

## Open Leads

1. Sign in to the WordPress admin.
2. Open **Leads** in the admin menu.
3. Use the list to review new enquiries and open a lead for its details.

The list shows the service, email, phone number, and current status.

## Lead statuses

Use the status field on each lead:

- **New** — not yet reviewed.
- **Contacted** — you have responded.
- **Quoted** — a quote has been sent.
- **Won** — the job or sale was won.
- **Lost** — the job or sale was lost or cancelled.

Statuses are for your internal workflow. They do not send automatic emails.

## Lead details

Each lead records the information submitted through the quote form, including:

- name, phone number, email address, and service address or ZIP code;
- service and service details;
- consent confirmation time;
- the page URL, referrer, and UTM details captured with the request;
- the business-notification status;
- a hashed client IP address and user agent.

If a lead came through a service landing page, the service name is included. If it came from the general contact form, it may show as a general inquiry.

## Notifications

New quote requests can be emailed to the address set under **LeadFlow → Business details → Notification email**.

- LeadFlow Core uses the site’s existing WordPress or hosting mail path.
- LeadFlow Pro adds managed email provider connections, test email, failure notices, and **Retry notification**.
- A failed notification does not delete the lead. Check **Leads** and the notification status.

See [Email delivery (Pro)](email-delivery/index.md).

## Spam and rate limits

- The quote form is rate-limited.
- Optional Cloudflare Turnstile can be enabled under **LeadFlow → Business details → Quote form security**.
- You may use other anti-spam tools, but do not block the built-in form submission.

## Privacy, retention, and deletion

- Set **Lead retention (days)** in **Business details**. `0` keeps leads indefinitely.
- Set **Delete data on uninstall** if you want leads, settings, and the Client Administrator role removed when LeadFlow Core is deleted.
- WordPress privacy tools include LeadFlow quote requests under **Settings → Privacy** for export and erasure requests.
- Leads are private. The Client Administrator role does not have access to leads.

See [Privacy and data](privacy-and-data.md) and [Troubleshooting](troubleshooting.md).

## Related

- [Privacy and data](privacy-and-data.md)
- [Business details](business-details.md)
- [Email delivery (Pro)](email-delivery/index.md)
- [Troubleshooting](troubleshooting.md)
