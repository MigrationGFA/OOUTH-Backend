# Changelog

## 0.1.1

- The API test books the next open weekday in Lagos instead of 18 November 2026, so a fresh database still has visit times.
- The Azure deploy workflow starts PostgreSQL 17 on port 5433, applies migrations, and then runs Vitest. The API tests no longer fail because nothing is listening on that port.
- Azure App Service can build and start the API. The process listens on `PORT` before migrations finish, Prisma includes the Linux engine Azure uses, and an Azure PostgreSQL URL is opened with SSL. The one-hour Entra token stays a local tool.
- The booking receipt downloads at once as a letterhead PDF. The public calendar reads the super consultant’s open times from the server, so directing a physical or virtual visit frees that time. The nurse vitals form shows the BMI working, the patient’s gender, and the adult weight band.
- Medical Ward A is removed. Patients who were on it move to a free bed on Soga Amusa Private Ward or Medi Proze Ward. A nurse assigns a bed without entering a diagnosis or plan.
- On the vitals page, medical background is one form. Past illness, surgery, allergies, current medication, family history, and immunization can be saved together, and any box can be left empty. The patient list shows up to 20 names and can be searched.
- Downloaded documents use one OOUTH letterhead. The visit receipt no longer names the consultant, and the total is written as NGN so the amount stays readable.
- Nurses record ward observations for admitted patients. A separate vitals page covers patients the desk has checked in or registered. A new patient gets medical history and vitals. A returning patient gets vitals only.
- The formulary import added 650 missing adult and paediatric presentations and did not change existing medicine codes. 471 of those stay pending pharmacist approval and are hidden from the consultant prescribing list. Running the import again inserts nothing.
- Passing a visit to another consultant clears the super consultant’s slot, so that time can be booked again. If the receiving consultant is already booked at the same time, the visit still moves and is stored without a slot key.
- Startup keeps Soga Amusa Private Ward and Medi Proze Ward, with beds 1 and 2. Existing occupied beds are left in place. The super consultant can rename a ward, add a ward, and add a bed. Those changes are audited.
- A nurse or consultant can append medical background (past illness, surgery, current medication, family history, immunization). A nurse can also append an allergy. Earlier entries stay on the chart.
- The live consultation overview keeps a short patient history on the page, and each section opens for the rest of the detail.
- Diagnoses and radiology examinations are stored as searchable catalogues and used when a consultant records a diagnosis or requests a scan.
- The consultation laboratory list uses the investigation guide. Search matches the test name, abbreviation, specimen, or group. A panel stays one order. Tests that already have a corporate price keep it.
- A consultant who accepts a patient’s call is taken to that visit’s consultation page. The video stays on that page with the history and clinical notes.
- A dropped socket waits 45 seconds before an accepted call is ended, so opening the consultation page can finish the video connection.
- Sign-in returns an access token and a refresh token as well as the session cookies. A phone that blocks the cross-site cookie can stay signed in by sending that token.
- `FRONTEND_ORIGIN` accepts a comma-separated list, so localhost and the corporate site can both call the API. An answered call opens full screen and can be returned to the small window. Password fields can show the typed password.
- The production build regenerates the Prisma client before TypeScript compiles, so catalog fields such as laboratory `section` are present.
- Corporate investigation prices are stored on the laboratory catalog. A missing test or medicine is created at startup so the consultation catalog can show it.
- A patient can rate a consultation after the call ends, including before the note is signed. Skipping the rating does not save one.
- Desk officers 2 and 3 collect pharmacy, laboratory, and scan work for physical visits only.
- A verified virtual visit can start an audio or video call before its scheduled time. The call screen shows the server’s reason when the call service rejects the attempt.
- While Paystack is not configured, Pay with Paystack records the visit payment as verified and the booking screens show a payment-successful popup.
- Production startup applies Prisma migrations and, on an empty database, loads departments, fees, and preview staff so patient registration has a `User` table.
- Registration and login behind Render no longer fail when `X-Forwarded-For` is present. Express trusts one proxy hop, and session cookies use SameSite=None; Secure for a frontend on another site.
- Added consultation audio and video calls. Socket.IO signals the patient and assigned consultant. WebRTC carries the media. `GET /api/calls/ice-config` returns STUN and optional TURN servers from the environment.
- Startup now connects Prisma with `DATABASE_URL` only and logs the host, port, and database name. `PGHOST`, `PGUSER`, `PGPORT`, and `PGDATABASE` remain for `npm run db:azure`.
- Pointed local setup at Azure Database for PostgreSQL through `npm run db:azure`, which builds `DATABASE_URL` from a Microsoft Entra access token.
- Generated the access, refresh, and video HMAC secrets in `.env`. Dummy Paystack keys stay unset for live charges.

## 0.1.0

- Added the Express, TypeScript, Prisma, and PostgreSQL API for the OOUTH frontend contract.
- Added authentication with Argon2id, a short access JWT, and rotating refresh cookies.
- Added booking, Paystack verification, consultation signing, desk, nursing, pharmacy, diagnostics, and ratings.
- Added the workspace snapshot, presence flags, and the administrator routes the screens call.
- Left Redis, SMS, Azure Blob, and a log platform unwired behind interfaces.
- Connected the frontend cache to the API, with IndexedDB draft recovery and a Paystack redirect.
- Documented every route in `docs/API.md`.
