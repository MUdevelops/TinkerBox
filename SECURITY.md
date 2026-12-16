# Security Policy

TinkerBox is a Next.js website with no application database. Local-capable tools process files and text in the browser. Analytics and error-reporting integrations are disabled in the production configuration.

## Reporting a vulnerability

Report security concerns through the Security tab of the [TinkerBox GitHub repository](https://github.com/MUdevelops/TinkerBox). Include the affected route, browser, and reproduction steps. Do not include passwords, private documents, or other sensitive user data.

The site uses a restrictive Content Security Policy and build-time checks around tool code. Review every new dependency, network request, browser permission, and iframe sandbox before merging.
