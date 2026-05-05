# Foundation — Backend API

Express.js API server for **Foundation** (on.foundation), a social quest and engagement platform. This repository is the **Node.js / Express** and **MongoDB** layer of a **MERN** application: **M**ongoDB, **E**xpress, **R**eact (client app lives separately), and **N**ode.js.

## Overview

The API supports user authentication, profile and verification flows, quests and bookmarks, ledgers and treasury-style balances, badges, direct messaging, AI-assisted text validation and moderation hooks, payments (Stripe / PayPal), multi-provider OAuth (Passport), email/SMS via AWS (SES/SNS), scheduled tasks, and Swagger-backed documentation.

Typical concerns handled here include:

- **Users & auth** — JWT sessions, cookies, Google verification, email verification, OTP, WebAuthn-style registration examples on the server
- **Quests & content** — start quests, bookmark quests, info questions, topics/preferences, search
- **Social & identity** — OAuth routes (GitHub, Google, Facebook, Twitter, LinkedIn, Instagram, etc.), badge verification flows
- **Economy & records** — ledger entries, treasury, redeem flows, finance webhooks
- **AI** — validation endpoints integrating OpenAI-style HTTP APIs for moderation and copy assistance
- **Operations** — maintenance middleware, optional reference-mode guards on admin/dev routes and crons, image generation test route

## Tech stack

| Layer | Technology |
|--------|------------|
| Runtime | Node.js |
| HTTP framework | Express 4 |
| Database ODM | Mongoose (MongoDB) |
| Auth | Passport, `jsonwebtoken`, bcrypt, `@simplewebauthn/server` |
| Integrations | AWS SDK (S3, SES, SNS), Stripe, PayPal, OpenAI client |
| API docs | Swagger (`swagger-jsdoc`, `swagger-ui-express`) |
| Testing | Jest, Supertest |

The **React** frontend is not included in this repository; it consumes this API over HTTPS and shares the same MERN product surface.

## Project layout (high level)

- `server/` — Express app setup, middleware, session, CORS, Swagger UI mount
- `start/routes.js` — central route registration
- `routes/` — HTTP route definitions per feature area
- `controller/` — request handlers and business orchestration
- `models/` — Mongoose schemas
- `middleware/` — auth, cookies, maintenance, caching, validation helpers
- `service/` — Passport strategies, cron, shared auth helpers
- `utils/` — S3 uploads, email, security helpers, treasury/ledger utilities, etc.
- `templates/` — HTML used for dynamic image generation
- `tests/` — Jest tests

## Requirements

- Node.js (LTS recommended)
- MongoDB instance reachable via `MONGO_URI` (or your deployment equivalent)

## Getting started

Install dependencies:

```bash
npm install
```

Run the server (development, with nodemon):

```bash
npm start
```

Run tests:

```bash
npm test
```

Configuration is supplied through your process environment (for example your hosting provider’s secret manager or shell exports). Common variables include `MONGO_URI`, `BASE_PORT`, `JWT_SECRET`, `FRONTEND_URL`, and provider keys for AWS, OAuth, Stripe, PayPal, and OpenAI as used by your deployment. Refer to the codebase for `process.env` usage.

When reference safeguards are enabled (default unless `REFERENCE_PUBLIC_SOURCE` is set to `false`), some scheduled jobs and dev-only routes may be limited—see `service/cron.js` and `routes/DevScriptRoutes.js`.

## API documentation

Interactive Swagger UI is mounted under:

`/foundation-api-documentation-swagger`

## License

ISC (see `package.json`).

---

## Notice: incomplete / reference publication

**This repository does not contain the complete production codebase.** Portions of logic, configuration, prompts, constants, and integration details are omitted, redacted, or simplified for **client confidentiality** and to prevent this repo from being a turnkey copy of the full system. Structure and feature areas are preserved for illustration and portfolio purposes only. For a full, production deployment, use the private codebase and approved tooling agreed with the project owner.
