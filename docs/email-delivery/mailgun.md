# Mailgun SMTP setup

## 1. Add and verify the domain

In Mailgun, add the sending domain and add the DNS records it requests. Wait for verification.

## 2. Create SMTP credentials

Create a Mailgun SMTP user/password for the domain. Use the SMTP password, not the API key, unless Mailgun's current dashboard tells you otherwise.

## 3. Configure LeadFlow

1. Open **LeadFlow → Email delivery**.
2. Select **Use LeadFlow SMTP**.
3. Select **Mailgun**.
4. Confirm host `smtp.mailgun.org` and port `587`/TLS. EU-region accounts may need `smtp.eu.mailgun.org`.
5. Enter the SMTP username and password.
6. Enter the verified From email.
7. Save and send a test email.

## Troubleshooting

- **Authentication failed:** create/use the SMTP credentials for the correct domain/region.
- **Sender rejected:** verify the domain and From address.
- **Connection timeout:** check the region host and outbound ports.
- **Quota:** check the Mailgun plan and account status.
