# CloseCove demo (demo.closecove.com)

Sales demo of CloseCove's missed-call text-back for contractors: HVAC, plumbing, roofing and electrical. Sample data only. Nothing is sent or saved.

## Pages

1. `/` — pick a trade, see the first text, try the website chat, see CloseCove pricing.
2. `/demo/missed-call` — a missed call turns into a booking request and an owner alert.
3. `/demo/winback` — reminders to past customers (Growth plan).
4. `/dashboard` — the owner's list of booking requests.

Add `?trade=hvac`, `plumbing`, `roofing` or `electrical` to a link to open that trade.

## Keep in step with the product

- The first text and the owner alert wording follow `closecove-missed-call` (`business.js`, `server.js`).
- Plans and prices follow the pricing section on closecove.com.

## Run locally

```bash
npm install
npm run dev
```
