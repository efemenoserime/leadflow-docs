# Email delivery (LeadFlow Pro)

Managed email delivery is a **LeadFlow Pro** feature. LeadFlow Core still stores leads and sends quote notifications and customer auto-replies through `wp_mail()` using the site's existing mail path.

If you already use WP Mail SMTP, FluentSMTP, Post SMTP, or a host SMTP service, configure only one transport. Pro requires LeadFlow Core to be active.

## Upgrading from earlier free releases

Native SMTP/provider setup moved from free LeadFlow Core to LeadFlow Pro. Install and activate Pro on sites that previously used **LeadFlow → Email delivery**; the saved credentials and provider settings are reused. If you stay on free Core, configure an SMTP plugin or the host mail path instead.

## Provider presets

The **LeadFlow → Email delivery** screen in LeadFlow Pro offers these SMTP presets:

| Provider | SMTP host | Ports | Notes |
|---|---|---|---|
| **Brevo** (recommended) | `smtp-relay.brevo.com` | 587/TLS, 465/SSL | Recurring free tier; good default for a small business |
| **Zoho CPaaS** (formerly ZeptoMail) | `smtp.zeptomail.com` | 587/TLS, 465/SSL | Use Zoho CPaaS, not Zoho Mail |
| Amazon SES | `email-smtp.<region>.amazonaws.com` | 587/TLS, 465/SSL | Replace the region; AWS sandbox/production steps apply |
| Postmark | `smtp.postmarkapp.com` | 587/TLS | Transactional-focused |
| Mailgun | `smtp.mailgun.org` | 587/TLS | EU accounts may use `smtp.eu.mailgun.org` |
| SendGrid | `smtp.sendgrid.net` | 587/TLS | Username is `apikey`; password is an API key |
| Resend | `smtp.resend.com` | 587/TLS | Username is `resend`; password is an API key |
| Other SMTP | Your host | Your port | Authentication is optional |

Presets fill the host, port, encryption, and guide. They never create an account or fill a password.

**Zoho Mail is not the right Zoho product for this.** Zoho Mail is a mailbox service and its usage policy prohibits automated/transactional sending. Zoho Campaigns is for marketing. Use **Zoho CPaaS** for transactional email.

## Before enabling native SMTP

1. Create or verify the sending domain or sender with your provider.
2. Add the provider's **SPF**, **DKIM**, and **DMARC** DNS records. Authentication matters more for inbox delivery than switching providers.
3. Choose a **From email** on the verified domain. Use a real business address such as `quotes@yourdomain.com`.
4. Find the provider's SMTP username/password (or API key) in its dashboard.
5. In **LeadFlow → Email delivery**, choose **Use LeadFlow SMTP**, the provider preset, enter the credentials and From email, and save.
6. Send a test email.

The From email is separate from the notification recipient in **Business details**. New quote requests are sent to the notification recipient with the customer's address in `Reply-To`; the From address is what the provider must authorize.

When native SMTP is active, the From email/name filters apply to all WordPress mail sent through `wp_mail()`, including password-reset and admin messages. This is normal for an SMTP transport, but be aware of it when troubleshooting.

## Test email

Use **Send test email** on the Email delivery screen. Success means WordPress/PHPMailer accepted the message for delivery. It does **not** guarantee inbox placement; check the provider dashboard, spam folders, SPF/DKIM/DMARC, and recipient reputation.

A test failure does not create a lead failure notice. A failed quote notification does; see below.

## Failed quote notifications

The lead is always stored under **Leads** before the email is sent. In LeadFlow Pro, if the business notification fails:

- An admin notice appears for administrators.
- Open the lead and use **Retry notification** in the Email notification box.
- Retry sends only the business notification. It does not resend the customer auto-reply.
- After success, the lead's notification status is updated and the failure notice is cleared.

Auto-replies remain best-effort and are not retried separately. There is no queue or automatic resend.

## Settings and secrets

- The SMTP password is never rendered back into the page.
- Leaving the password field blank preserves the saved password; use **Remove the saved password** to clear it.
- For a production site, define the password outside the database in `wp-config.php`:

```php
define( 'LEADFLOW_SMTP_PASSWORD', 'your-provider-smtp-key' );
```

When this constant is defined, the settings page disables the password field and uses the constant.

- The SMTP option is not exposed through the WordPress REST API.
- Configuration is per site, including on multisite networks.
- The plugin does not create provider accounts, subscribe to plans, or verify DNS records.

## Provider costs and free tiers

Pricing and limits change. These notes were checked in December 2026; verify the provider's current terms before subscribing.

| Provider | Free allowance | Paid model |
|---|---|---|
| Brevo | 300 emails/day, recurring | Paid plans start around $9/month |
| Zoho CPaaS | First email credit free (10,000 emails) | 1 credit = 10,000 emails for $2.50; credits expire after 6 months |
| Amazon SES | No recurring free tier | Pay-as-you-go, around $0.08 per 1,000 emails for the first tier, plus data/features |

Brevo is recommended because the free allowance renews daily and covers most small service-business form volumes. Zoho CPaaS is a useful lower-cost pay-as-you-go option, especially for sites already using Zoho. Managed provider delivery requires LeadFlow Pro; the provider accounts themselves are created directly with the provider.

## Guides

- [Brevo](brevo.md)
- [Zoho CPaaS](zoho-cpaas.md)
- [Amazon SES](amazon-ses.md)
- [Postmark](postmark.md)
- [Mailgun](mailgun.md)
- [SendGrid](sendgrid.md)
- [Resend](resend.md)
- [Other SMTP](other-smtp.md)
- [Existing SMTP plugin](existing-smtp.md)
- [Troubleshooting](troubleshooting.md)
