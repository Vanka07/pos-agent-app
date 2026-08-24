# POSBook / pos-agent-app — Review for Jay

**Date:** 2026-08-24  
**Repo:** https://github.com/Vanka07/pos-agent-app  
**Scope:** Read-only review of this Expo codebase. No production edits. No deploy.  
**Live merchant product (separate):** marketing at https://ojapos.app → app at https://app.ojapos.app

---

## Verdict

This repo is a **local-only prototype** of a Nigerian **POS-agent banking notebook** (branded **POSBook** in the UI). It is **not** the live Oja POS merchant app, it does **not** talk to Supabase or any API, and it has **no billing**.

GitHub’s description (“Agent management app for Oja POS”) overstates what the code is. Treat this as an early Vibecode prototype of a *different product idea* (agent float / cash reconciliation), not as source for `app.ojapos.app`.

**Do not ship this as-is.** Core money math is inconsistent, onboarding is skipped by default, “reset” restores demo data, and several screens claim features that are not implemented (sync, cash-point finder, working support contacts).

---

## 1. What this repo actually is

Built in a single Vibecode session on **2026-01-29**. Commit messages are the chat log (“lets try this idea…”, “I need a project file so I can move this to my github”). The original pitch:

> POS/Agent Banking Management App — track transactions, manage float, find nearest cash points, and reconcile daily earnings.

What shipped is a **manual ledger**: the agent types in withdrawals, deposits, transfers, bills, and airtime after the fact. Nothing talks to a bank, a POS terminal, or a processor.

| Claim (README / About) | Code |
|---|---|
| “Ready for Deployment” / “fully functional” | Local demo with seeded data |
| “Works Offline” + “Data syncs when you reconnect” | Offline only. **No sync exists.** |
| “Find nearest cash points” (original pitch) | `CashPoint` type exists; **no screen, no map, no data** |
| Brand **POSBook**, support@posbook.ng, 0800-POS-BOOK | Dead UI. No Oja branding in the app |
| GitHub: “Agent management app for Oja POS” | No Oja API, no shared schema, no link to the PWA |

Leftover from an even earlier idea: `src/lib/store.ts` is a complete unused **Ajo / rotating-savings** Zustand store. It is not imported by any screen.

`package.json` is still `template-app-53`. `app.json` is still the Vibecode shell (`name`/`slug`/`scheme` = `vibecode`). `react-native-purchases` is on the template dependency list and unused.

---

## 2. How this relates to app.ojapos.app

Live marketing (`oja-landing`, https://ojapos.app) sends **merchants** to **https://app.ojapos.app**. That app is a **separate Expo / React Native Web PWA** (Vercel). It is **not built from this repo**.

| | This repo (`pos-agent-app`) | Live PWA (`app.ojapos.app`) |
|---|---|---|
| Audience | POS *agents* (agent banking) | Shop *merchants* (retail POS) |
| In-app name | POSBook | Oja POS |
| Job | Log cash-out / cash-in, float, daily close | Sell, stock, credit book, staff, catalog |
| Data | Zustand + AsyncStorage only | Offline-first + **Supabase** (`shops`, `products`, `sales`, `customers`, `shop_members`, `expenses`, `stock_movements`, `analytics_events`, …) |
| Auth | Onboarding flag only | Device **4-digit PIN** + optional **Supabase email sign-in / sign-up** (`/cloud-auth`) |
| Billing | None | **Paystack** (test key in the public bundle) + `paystack-verify` Edge Function; plans Starter / Growth / Business |
| Branding | Blue/green dark “fintech” | Burnt orange Oja |
| Shared code | None found | — |

Public landing also mentions APK at `download.oja.app` and Paystack callback at `https://ojapos.app/payment-callback`. None of that is referenced here.

**Practical takeaway:** this repo is an adjacent prototype, not a module of the merchant PWA. If Jay wants an “agent management” product for Oja, it would be a **new app** (or a new role inside the PWA), not a polish pass on POSBook.

Related public repos under the same GitHub user:

- `Vanka07/oja-landing` — static marketing + Paystack return page
- `Vanka07/pos-agent-app` — this prototype
- Merchant PWA source is **not** in this user’s public repos (only the deployed bundle was inspected)

---

## 3. Screen map

Expo Router, file-based. Root stack in `src/app/_layout.tsx`. Four tabs in `src/app/(tabs)/_layout.tsx`.

```
Launch
  └─ useProtectedRoute()
        ├─ !hasCompletedOnboarding → /onboarding → /setup-profile → /(tabs)
        └─ else → /(tabs)

/(tabs)
  ├─ index          Dashboard
  ├─ transactions   History + search + type filters
  ├─ float          Float / cash / reload history
  └─ reconcile      Start day / close day / 7-day history

Stack (outside tabs)
  ├─ /new-transaction     Modal — log a txn
  ├─ /reload-float        Modal — add float
  ├─ /transaction/[id]    Detail + copy ref/phone
  ├─ /settings            Profile edit + reset
  ├─ /help                Tips + FAQ + dead contact rows
  ├─ /about               POSBook v1.0.0
  └─ /modal               Unused Vibecode stub
```

**Dashboard:** greeting, hardcoded “Online” pill, float card, cash on hand, today’s fee total, daily-target bar, quick actions (withdrawal / deposit / transfer / bills — **not** airtime), today’s counts, recent 5 txns. Getting-started guide only if `transactions.length === 0` (never on first launch because demo data is preloaded).

**Transactions:** search by reference or customer name; filters All / Withdrawals / Deposits / Transfers / Bills (**airtime has no filter**); grouped by date.

**Float:** low (< ₦50k) and critical (< ₦20k) banners; reload history; jump to reconcile.

**Reconcile:** start day with `float + cash`; close-day modal asks for “actual closing balance”; expected = opening + today’s fees.

No login, staff, PIN, reports export, notifications, or maps screens.

---

## 4. Auth

**There is no authentication.**

`useProtectedRoute` treats `onboarding` + `setup-profile` as an “auth group”. The only gate is `hasCompletedOnboarding` in Zustand.

Profile setup collects name, optional business name, phone, location, optional starting float. It does **not** verify the phone. ID is `Math.random()`. Terminal ID and bank partner are never collected (demo agent has them; new profiles do not; Settings shows “Not set” and they are not editable).

No PIN, password, OTP, session, SecureStore, or biometric lock. `expo-secure-store` and `expo-auth-session` are template packages only.

**First-launch bug:** `initialState.hasCompletedOnboarding` is **`true`** and a demo agent (Chidi Okonkwo, Ikeja, First Bank, ₦185,000 float) plus six “today” transactions are persisted. New users **skip onboarding** and land on a fake business. Settings → Reset App Data calls `resetStore()`, which restores **the same demo state**, then navigates to `/onboarding` — the guard immediately sends them back to tabs.

Hydration is a `setTimeout(100)` before splash hide. Zustand persist is async; 100ms is not a real hydration wait. Possible flash / wrong first route on slow storage.

---

## 5. What it talks to (API / Supabase)

**Nothing.**

Grep of `src/` finds no `fetch`, no Supabase client, no axios, no env-based API URL. `@tanstack/react-query` is mounted in the root layout and unused.

`.env` only has unused Vibecode placeholder AI keys (`…-n0tr3al`). `.gitignore` does **not** ignore `.env`.

Contrast: the **live merchant PWA** talks to:

- `https://bjpqdfcpclmcxyydtcmm.supabase.co`
- Edge Function `paystack-verify`
- Paystack Checkout
- Open Food Facts (barcode lookup)
- WhatsApp (`wa.me`)

This repo shares none of that.

---

## 6. Billing

**None in this app.** No paywall, no plans, no RevenueCat usage, no Paystack, no IAP.

Merchant billing lives on the **other** product:

- Landing: Starter free / Growth ₦2,500/mo / Business ₦5,000/mo
- PWA: Paystack checkout (public bundle currently ships a **`pk_test_…` key**)
- Landing `payment-callback.html` treats any `reference` / `trxref` query as success (client-side only)

Not in scope to change, but useful so Jay does not look for billing here.

---

## 7. Data model (local)

Persisted under AsyncStorage key `pos-storage` via Zustand `persist`.

**Agent:** id, name, businessName, phone, location, optional terminalId / bankPartner, floatBalance, cashOnHand, dailyTarget.

**Transaction:** id, type (`withdrawal|deposit|transfer|bills|airtime`), amount, fee, optional customer, generated `POS…` reference, status (`successful|failed|pending`), timestamp, note.  
UI **always writes `successful`**. Failed / pending are display-only leftovers.

**FloatReload:** amount, source (`bank|transfer|cash|agent`), optional sourceName / note.

**DailyReconciliation:** opening/closing, counts, fees, discrepancy, `isClosed`.

Helpers: `formatNaira`, type labels/colors, date grouping.

IDs and references use `Math.random()` / timestamp slices — fine for a demo, not for a ledger.

---

## 8. Findings (code, not a rewrite list)

Severity is about **money / trust**, not polish.

### P0 — money and first-run trust

1. **Fee math does not match the docs.**  
   README and Help FAQ: withdrawal 1% cap ₦200, deposit 0.5% cap ₦100, transfer 1% cap ₦150, bills ₦100, airtime ₦50.  
   `new-transaction.tsx` uses **flat defaults**: 100 / 50 / 50 / 100 / **0**.  
   Demo rows use a third set (e.g. ₦20k withdrawal → ₦200).  
   An agent who trusts the FAQ will record the wrong commission.

2. **Balance-impact copy is inverted vs the store.**  
   Store (and Help FAQ — correct for Nigerian agent banking):  
   - withdrawal → float **up**, cash **down**  
   - deposit → float **down**, cash **up**  
   `transaction/[id].tsx` says the opposite. Same event, two stories.

3. **Demo data is the default product.**  
   First open and “reset” both show Chidi’s books. Easy to mistake for a live connected terminal (“Online” is hardcoded).

4. **Close-day formula is not a real reconciliation.**  
   Expected = opening (float+cash) + fees only.  
   Ignores float reloads, cash-vs-float mix, and transfer/bills/airtime principal.  
   Discrepancy = `closing − opening − fees`. A correct day can show a large “miss.”

5. **Cash float reload does not move cash.**  
   `addFloatReload` only increments `floatBalance`. Source `cash` would overstate total (cash still sitting in `cashOnHand`).

### P1 — product / correctness

6. About page promises **cloud sync**. There is none.  
7. Help WhatsApp / email / phone rows are **not wired** (`Linking` never called).  
8. Settings reset uses `Alert.alert` and does not wipe to empty.  
9. Terminal ID / bank partner cannot be set after leaving the demo agent.  
10. `updateTransaction` exists but nothing can mark failed/pending or correct a mistake (Help says this is intentional; there is also no reversing entry).  
11. Transactions filter omits airtime.  
12. Unused `CashPoint` type — pitch feature never built.  
13. Unused Ajo store (`src/lib/store.ts`) and `/modal` stub.  
14. QueryClient unused; persist race on boot.

### P2 — hygiene

15. README / About / Settings still say POSBook v1.0.0 © 2024; GitHub and landing say Oja 2026.  
16. `posbook-app.zip` is a snapshot of the same tree (committed binary).  
17. No tests. No CI. Commit history is not reviewable as product history.  
18. Template surface (`react-native-purchases`, AI `.env` placeholders) is noise if someone later treats this repo as production.

---

## 9. What works as a clickable demo

Within the local-ledger scope, the loop is complete:

- Log a transaction → balances update → appears on Dashboard / Transactions / detail  
- Reload float → history + balance  
- Start / close day → history row  
- Search and type filters  
- Edit name / phone / location / daily target  
- Haptics + success screens on submit  
- Dark theme is consistent

That is enough for a **pitch demo**. It is not a system of record.

---

## 10. Recommendations (guidance only — not done in this PR)

1. **Keep this repo out of the merchant production path.** Do not deploy, do not point ojapos.app at it, do not merge it into the PWA.  
2. **Decide the product:** (A) throwaway prototype, (B) rewrite as a real Oja *agent* role on the existing Supabase project, or (C) keep a standalone agent app with PIN + optional cloud. This codebase is closest to (A).  
3. If anyone continues here for demos: start empty (`hasCompletedOnboarding: false`, no seeded books), implement the published fee table in one place, and make detail-screen impact match the store.  
4. For a real agent product, reuse the **merchant** stack (PIN, Supabase shops/members, Paystack if you charge agents) rather than this store.

---

## 11. Files that matter

| Path | Role |
|---|---|
| `src/app/_layout.tsx` | Providers + onboarding gate |
| `src/app/(tabs)/*` | Four main screens |
| `src/app/new-transaction.tsx` | Ledger write + flat fees |
| `src/app/reload-float.tsx` | Float write |
| `src/app/transaction/[id].tsx` | Detail (impact copy bug) |
| `src/app/setup-profile.tsx` / `onboarding.tsx` | Local “auth” |
| `src/app/settings.tsx` / `help.tsx` / `about.tsx` | Profile, dead support, sync claim |
| `src/lib/pos-store.ts` | All state, demo seed, balance rules |
| `src/lib/store.ts` | Dead Ajo leftover |
| `README.md` | Feature list; overstates readiness and fees |
| `app.json` / `package.json` | Still Vibecode template identity |

---

*Review only. No application code was changed.*
