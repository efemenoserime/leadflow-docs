# Existing SMTP plugin or host mail

Leave **Transport mode** set to **Use WordPress / existing SMTP plugin** if the site already uses:

- WP Mail SMTP
- FluentSMTP
- Post SMTP
- a host-provided SMTP relay
- another plugin that configures PHPMailer

In this mode LeadFlow Core does not configure PHPMailer or override the From address. The existing plugin or host remains the transport owner.

## Rules

1. Do not enable LeadFlow SMTP while another SMTP plugin is active. Use one transport.
2. Use the existing plugin's settings to configure the provider; use LeadFlow only for the test email and quote notifications.
3. If you switch to LeadFlow SMTP, disable the other SMTP plugin first so it does not compete for PHPMailer.
4. If using WP Mail SMTP, check its provider-specific setup steps and its test email feature.

## Test

Use **LeadFlow → Email delivery → Test email** to test the existing transport. The test uses the saved transport.

The test email and the quote notification both use `wp_mail()`. The provider/plugin still decides whether the From address, SPF, DKIM, and DMARC are valid.
