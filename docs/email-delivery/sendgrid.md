# SendGrid SMTP setup

## 1. Verify the sender

In SendGrid, complete sender authentication for the domain or a single sender address. Domain authentication is preferred for production.

## 2. Create an API key

Create a SendGrid API key with mail-sending permission.

## 3. Configure LeadFlow

1. Open **LeadFlow → Email delivery**.
2. Select **Use LeadFlow SMTP**.
3. Select **SendGrid**.
4. Confirm host `smtp.sendgrid.net` and port `587`/TLS. Port `465`/SSL is an alternative.
5. Username must be `apikey`; the password is the API key.
6. Enter the verified From email.
7. Save and send a test email.

## Troubleshooting

- **Authentication failed:** username must be exactly `apikey`; use the API key as the password.
- **Sender rejected:** complete sender authentication.
- **Timeout:** try 587/TLS or 465/SSL; check the host.
- **Plan usage:** check the SendGrid account limits and API key permissions.
