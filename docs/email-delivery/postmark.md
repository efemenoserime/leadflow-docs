# Postmark SMTP setup

Postmark focuses on transactional email. You need a Postmark server and a verified sender/domain.

## 1. Verify the sender

In Postmark, add and verify the sending domain or sender signature. For production, verify the domain and add the required DNS records.

## 2. Get the Server API token

Open the Postmark server and copy the **Server API token**.

For Postmark SMTP, the username and password are both the Server API token.

## 3. Configure LeadFlow

1. Open **LeadFlow → Email delivery**.
2. Select **Use LeadFlow SMTP**.
3. Select **Postmark**.
4. Confirm host `smtp.postmarkapp.com` and port `587`/TLS. Port `465`/SSL or `2525` may be used if your host supports them.
5. Use the Server API token as both the SMTP username and password.
6. Enter the verified From email.
7. Save and send a test email.

## Troubleshooting

- **Authentication failed:** use the Server API token for both username and password.
- **Sender not verified:** verify the sender signature or domain.
- **Connection timeout:** try another supported port; check outbound SMTP.
- **Billing/limit:** check the Postmark plan and server status.
