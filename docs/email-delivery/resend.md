# Resend SMTP setup

## 1. Verify the domain

In Resend, verify the sending domain and add the requested DNS records.

## 2. Create an API key

Create an API key with sending permission.

## 3. Configure LeadFlow

1. Open **LeadFlow → Email delivery**.
2. Select **Use LeadFlow SMTP**.
3. Select **Resend**.
4. Confirm host `smtp.resend.com` and port `587`/TLS. Port `465`/SSL is an alternative.
5. Username is `resend`; the password is the API key.
6. Enter a From email on the verified domain.
7. Save and send a test email.

## Troubleshooting

- **Authentication failed:** username must be `resend`; use the API key as the password.
- **Domain not verified:** verify the domain and DNS records.
- **Timeout:** try 587/TLS or 465/SSL.
- **Plan/limit:** check the Resend account and current usage.
