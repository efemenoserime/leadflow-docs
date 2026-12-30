# Email delivery troubleshooting

## First checks

1. Open **LeadFlow → Email delivery** and confirm the current transport.
2. For native SMTP, confirm the transport is **Use LeadFlow SMTP** and all fields are filled.
3. Confirm the From email is on a domain verified with the provider.
4. Check SPF, DKIM, and DMARC at the DNS provider.
5. Send a test email.

## SMTP connection or timeout

- Try port `587` with TLS or `465` with SSL.
- Confirm the host accepts your server's outbound connections. Many hosts block port 25.
- Confirm the provider hostname and region are correct. For Amazon SES, replace the `us-east-1` portion of the host.
- Contact the host if outbound SMTP is blocked.

## Authentication failed

- Use the provider's SMTP username/password or SMTP key, not the account password.
- Brevo: use the SMTP login and SMTP key.
- **Brevo: unauthorized IP address.** Brevo can block SMTP keys from IPs that are not on its authorized list even when the SMTP key is correct. In Brevo, open **Settings → Security → Authorized IPs**, select **SMTP keys**, and either authorize the server's outbound IP or deactivate blocking for SMTP keys. Use a dedicated development key while testing locally; a changing ISP IP will otherwise require repeated changes. Leaving SMTP-key IP blocking off is acceptable if the key is protected like a password; keep API-key blocking on.
- Zoho CPaaS: use the Mail Agent credentials.
- Postmark: server token as both username and password.
- SendGrid: username `apikey`, password is the API key.
- Resend: username `resend`, password is the API key.
- Amazon SES: use SES SMTP credentials, not IAM access keys.

## Sender rejected or marked as spam

- Verify the sender/domain in the provider.
- Set the From email to the verified address/domain.
- Add SPF, DKIM, and DMARC.
- Avoid using a free mailbox address as the From address.
- Check the provider's suppression/bounce list and account status.

## Test succeeds but mail is not in the inbox

A successful test means the provider accepted the message. It does not prove inbox placement. Check spam, provider logs, DNS authentication, and sender reputation.

## Lead notification failed

The lead is still under **Leads**. Admins see a failure notice. Open the lead and choose **Retry notification**. Retry sends only the business notification, not the customer auto-reply.

## Quotas and sandboxes

- Brevo and Zoho plans have sending limits; check current usage.
- AWS SES sandbox accounts can send only to verified recipients until production access is granted.
- Other providers may have daily/monthly limits or require a paid plan.

## No queue or automatic retry

LeadFlow Core sends mail immediately through WordPress. It does not queue or retry automatically. Retrying a failed quote notification is manual. A slow provider can delay the form request; check provider status and host connectivity.

## Zoho

If you selected Zoho Mail SMTP, switch to **Zoho CPaaS (formerly ZeptoMail)**. Zoho Mail is not for automated transactional emails. Zoho Campaigns is for marketing, not quote notifications.
