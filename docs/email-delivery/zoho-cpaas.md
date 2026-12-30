# Zoho CPaaS (formerly ZeptoMail) SMTP setup

Zoho CPaaS is Zoho's transactional email service. It was formerly called **ZeptoMail**; the SMTP hostname remains `smtp.zeptomail.com`.

## Use the right Zoho product

- **Use Zoho CPaaS** for automated quote notifications and auto-replies.
- **Do not use Zoho Mail SMTP.** Zoho's usage policy says Zoho Mail cannot be used for automated or transactional email.
- **Do not use Zoho Campaigns**; that is a marketing/newsletter product.

## 1. Create or open the account

Sign up or log in at <https://www.zoho.com/cpaas/>.

The first email credit is currently free (10,000 emails). Paid email credits are sold in 10,000-email units and expire after six months. Verify current pricing before relying on it.

## 2. Verify the domain and create a Mail Agent

In Zoho CPaaS:

1. Add and verify the sending domain.
2. Add the required domain authentication/DNS records.
3. Create an email **Mail Agent** for the site or application.
4. Open the Mail Agent's setup information to copy the SMTP username and password.

## 3. Configure LeadFlow

1. Open **LeadFlow → Email delivery**.
2. Set **Transport mode** to **Use LeadFlow SMTP**.
3. Set **Provider preset** to **Zoho CPaaS (formerly ZeptoMail)**.
4. Confirm host `smtp.zeptomail.com`, port `587`, and **TLS**. Port `465` with **SSL** is an alternative.
5. Enter the Mail Agent SMTP username and password.
6. Enter a From email on the verified domain.
7. Save and send a test email.

## 4. Verify a real quote

Submit a quote and check the lead, the business notification, the spam folder, and the customer auto-reply.

## Troubleshooting

- **Authentication failed:** use the Mail Agent SMTP credentials, not the Zoho account password or an API token unless the Mail Agent explicitly supplies it.
- **Sender rejected:** verify the sending domain and From address.
- **Connection timeout:** try 587/TLS or 465/SSL; check host outbound restrictions.
- **No credits:** check the email credit balance in Zoho CPaaS; expired credits cannot be used.
- **Wrong product:** if you are in Zoho Mail or Zoho Campaigns, switch to Zoho CPaaS.
