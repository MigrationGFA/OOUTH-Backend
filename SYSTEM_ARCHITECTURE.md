# System architecture

```mermaid
flowchart LR
  nextApp[Next.js screens]
  httpClient[lib/api/http.ts]
  expressApi[Express modules]
  prisma[Prisma]
  postgres[(PostgreSQL)]
  paystack[Paystack]
  mail[Nodemailer]
  nextApp --> httpClient --> expressApi --> prisma --> postgres
  expressApi --> paystack
  expressApi --> mail
  socketSignaling[Socket.IO signaling]
  expressApi --> socketSignaling
```

The API is one Express process behind the host proxy, whether that host is Render or Azure App Service. Express trusts one proxy hop so client addresses and HTTPS are taken from `X-Forwarded-For` and `X-Forwarded-Proto`. On Azure the process listens on `0.0.0.0` and the platform port. `GET /api/health` answers while migrations and the startup catalogues are still running. Other routes answer 503 until that work finishes. Cloudflare's `CF-Connecting-IP` is the rate-limit key when that header is present. Route ownership lives in `src/services` and `src/routes`: auth, appointments, payments, encounters, and operations. Ward names and beds are hospital records, not a fixed list in the client. Medical background is stored as new rows, so a later entry does not replace an earlier one. They share Prisma, the audit helper, and the error envelope. A service can be split out later because it talks to other areas through Prisma models and HTTP, not through another service's private helpers.

`GET /api/session/workspace` uses the same visibility rules as the list routes and returns one `AppState` snapshot. The browser keeps that snapshot in memory. Mutations call one endpoint and then reload the snapshot.

PostgreSQL holds users, clinical records, documents, the medicine, diagnosis, imaging, and laboratory catalogues, and the desk ledger. After the port is open, startup runs `prisma migrate deploy`, then loads departments, fees, preview staff, catalogues, and wards. Startup opens Prisma with the `DATABASE_URL` value and logs that host. A host on Azure Database for PostgreSQL is connected with SSL. `PGHOST`, `PGUSER`, `PGPORT`, and `PGDATABASE` remain available for `npm run db:azure`, which rewrites `DATABASE_URL` with a short-lived Entra token for this computer. The running API does not connect through those variables, and the deployed Web App does not use that token. Clinical encounters, allergies, medication administrations, and payments are not deleted. Staff, departments, and inventory use `deletedAt` when a record must leave active lists.

Jobs use BullMQ only when `REDIS_URL` is present. Otherwise the in-process queue runs the same job names. SMS, Azure Blob, and an external log platform are interfaces with no live calls. Video tokens are HMAC values. Consultation calls use one Socket.IO server on the API process for signaling and WebRTC in the browser for audio and video. A patient may rate that visit after the call ends. Desk officers 2 and 3 collect pharmacy, laboratory, and scan work only for physical visits. TURN credentials stay in the environment and are returned only to a signed-in caller.
