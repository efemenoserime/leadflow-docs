# Brevo SMTP setup

Brevo is the recommended default for small service-business sites. Its free plan includes 300 emails/day, and the SMTP setup is simple.

## 1. Create or open the account

Sign up or log in at <https://www.brevo.com/>. If the business already uses Brevo for marketing, the transactional messages may share the account's daily sending allowance. Check current usage before relying on the free tier.

## 2. Verify the sender or domain

In Brevo, add and verify the sender address or sending domain. For reliable delivery, authenticate the domain:

- SPF record
- DKIM record
- DMARC record

The exact DNS values come from Brevo. Add them at the company's DNS provider and wait for verification.

## 3. Get the SMTP credentials

In Brevo, open **SMTP & API → SMTP**. Copy:

- the SMTP login;
- the SMTP key (the password for SMTP).

Do not use the Brevo account password. The SMTP key can be revoked and regenerated separately.

## 4. Configure LeadFlow

1. Open **LeadFlow → Email delivery**.
2. Set **Transport mode** to **Use LeadFlow SMTP**.
3. Set **Provider preset** to **Brevo**.
4. Confirm host `smtp-relay.brevo.com`, port `587`, and **TLS**. Use port `465` with **SSL** only if your host requires it.
5. Enter the SMTP login and SMTP key.
6. Enter a From email on the verified domain, such as `quotes@yourdomain.com`.
7. Save, then send a test email.

## 5. Verify a real quote

Submit the quote form, then check:

- the lead under **Leads**;
- the business notification inbox and spam folder;
- the customer auto-reply;
- the notification status on the lead.

## Troubleshooting

- **Authentication failed:** use the SMTP key, not the Brevo account password; confirm the SMTP login.
- **Authentication failed with "Unauthorized IP addresses are blocked for your SMTP keys":** Brevo has an IP allowlist enabled for SMTP keys. Authorize the sending server's outbound IP, or disable IP blocking for SMTP keys in **Settings → Security → Authorized IPs**. A local development IP changes frequently; use a dedicated development key and turn IP blocking off for SMTP keys while testing. Keep API-key blocking enabled.
- **Sender rejected:** verify the sender/domain and use a From address the account is allowed to send for.
- **Connection timeout:** try port 587/TLS or 465/SSL; ask the host whether outbound SMTP is blocked.
- **Spam placement:** confirm SPF, DKIM, and DMARC; avoid using a free mailbox as the From address.
- **Daily limit reached:** check the account's sending usage and plan.
