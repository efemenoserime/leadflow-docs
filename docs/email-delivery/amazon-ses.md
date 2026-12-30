# Amazon SES SMTP setup

Amazon SES is inexpensive at volume but has more AWS-specific setup. New AWS accounts may be in the SES sandbox, where sending is limited to verified recipients until production access is granted.

## 1. Verify the sender

In the AWS Region you plan to use, verify a sending domain or email address in Amazon SES. Add the DNS records AWS requests for domain verification and DKIM.

A verified domain is strongly preferred over a free mailbox address.

## 2. Create SMTP credentials

1. Create an IAM user with permission to send through SES.
2. Generate the user's SMTP credentials.
3. Save the SMTP username and SMTP password shown by AWS. These are not the AWS access key ID and secret access key.

## 3. Configure LeadFlow

1. Open **LeadFlow → Email delivery**.
2. Set **Transport mode** to **Use LeadFlow SMTP**.
3. Set **Provider preset** to **Amazon SES**.
4. Change the `us-east-1` part of the host to your AWS Region, for example `email-smtp.eu-west-1.amazonaws.com`.
5. Use port `587` with **TLS**, or `465` with **SSL**.
6. Enter the SMTP username and SMTP password.
7. Enter the verified From email.
8. Save and send a test email.

## 4. Sandbox and production access

In the SES sandbox, you can generally send only to verified email addresses. Request production access in AWS before using the form for real customers. Check the AWS console for the current process.

## Troubleshooting

- **Email not authorized:** SES sandbox restrictions; verify recipients or request production access.
- **Authentication failed:** use SES SMTP credentials, not IAM access keys.
- **Wrong endpoint:** replace the region in the host; the endpoint depends on the AWS Region.
- **Sender rejected:** verify the domain or sender and use a matching From address.
- **Costs:** SES is pay-as-you-go; data transfer and extra features may add charges. Check AWS pricing.
