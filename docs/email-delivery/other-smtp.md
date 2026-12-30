# Other SMTP

Use **Other SMTP** when the provider is not listed or the site has a custom SMTP relay.

1. Enter the SMTP hostname and port.
2. Choose TLS, SSL, or None. Prefer TLS on port 587 or SSL on port 465.
3. Enter a username and password if the server requires authentication. If both are blank, authentication is disabled.
4. Enter a From email the SMTP server is allowed to send for.
5. Save and send a test email.

If the relay uses port 25, check whether the WordPress host or network blocks outbound port 25. Use 587/465 when possible.

Do not use a mailbox SMTP service that prohibits automated/transactional sending. Use a transactional provider or a relay the business is authorized to use.
