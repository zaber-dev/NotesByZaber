# Security Policy

This is a static site with no server-side runtime, database, or user
authentication — the attack surface is small, but the build pipeline and
GitHub Pages deployment are still worth protecting.

## Supported Versions

Only the `main` branch is maintained. There are no versioned releases.

## Reporting a Vulnerability

If you find a security issue — for example, a way to inject content through
the build process, a vulnerable dependency, or a GitHub Actions workflow
misconfiguration — please **do not open a public issue**.

Instead, email **mahedizaber51@gmail.com** with:

- A description of the issue and its potential impact
- Steps to reproduce, if applicable
- Any suggested fix

You should expect an initial response within a few days. Once resolved, the
fix will be credited to you in the commit/release notes unless you prefer to
remain anonymous.

## Scope

In scope:

- The Astro build pipeline and its dependencies
- The GitHub Actions workflows in `.github/workflows`
- XSS or injection vectors in rendered Markdown content

Out of scope:

- The GitHub Pages hosting platform itself
- Third-party links referenced from articles
