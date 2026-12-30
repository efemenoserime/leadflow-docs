# Privacy and data

LeadFlow is installed on your own WordPress site. You are responsible for the privacy notices, consent, and data handling for the leads and visitor data collected on that site.

## Privacy policy page

Create and publish a privacy policy under **Settings → Privacy**. The quote form’s consent link points to the page you select there.

Your privacy policy should explain:

- what the quote form collects;
- why you collect it;
- which service providers receive it;
- how long you keep it;
- how visitors can request access or deletion.

## Lead data on your site

- Quote requests are stored in your WordPress database under **Leads**.
- Lead retention is controlled under **LeadFlow → Business details → Lead privacy**.
- A retention value of `0` keeps leads indefinitely.
- **Delete data on uninstall** removes leads, LeadFlow settings, and the Client Administrator role if LeadFlow Core is deleted.
- The Client Administrator role cannot view leads.

Efeme does not receive lead data from your site in ordinary operation, and LeadFlow does not send lead data to Efeme Core.

## Personal data requests

WordPress includes personal data export and erasure tools under **Settings → Privacy**.

1. Enter the visitor’s email address.
2. Run the export or erase request.
3. Confirm the request by email.
4. Review the LeadFlow quote request data that WordPress includes.

Keep records of requests and responses as required by applicable law.

## Optional third-party services

The site owner chooses and configures any optional services:

- email or SMTP providers;
- Cloudflare Turnstile;
- tracking and analytics providers;
- hosting providers.

Those providers are not Efeme subprocessors. Review their terms and privacy policies and disclose them in your own privacy policy.

If you enable tracking, obtain consent where required. See [Tracking and events](tracking.md).

## Efeme policies

For Efeme’s own privacy, refund, and data processing terms, see:

- https://efeme.ng/policies/leadflow-pro-eula
- https://efeme.ng/policies/privacy
- https://efeme.ng/policies/leadflow-pro-refund-policy
- https://efeme.ng/policies/data-processing-agreement

## Related

- [Leads](leads.md)
- [Business details](business-details.md)
- [Tracking and events](tracking.md)
- [Email delivery (Pro)](email-delivery/index.md)
