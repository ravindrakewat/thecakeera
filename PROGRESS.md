# The Cake Era: production-readiness overhaul progress

Work proceeds in priority order: security and data integrity first, then UI.
`[x]` means implemented and verified by a test or check that was actually run.
`[~]` means partly done; the note says what is left.

Backend tests: `cd server && npm test` (Node's built-in runner + in-memory MongoDB; never touches a real database).

## Phase 2: Security and backend bugs (done, 66/66 tests passing)
- [x] Credentials removed from tracked files (`server/.env.example`, README) and from the local sync scripts
- [x] Razorpay webhook: signature mandatory, timing-safe compare, secret required (`payments.test.js`)
- [x] Webhook amount and currency checked against the order
- [x] Atomic payment confirmation: verify + webhook racing deduct stock once (mutation-tested)
- [x] Payment for a cancelled order → refund flagged, never confirmed
- [x] Admin search `$or` crash fixed (products, inventory, orders, customers); sales-report `$gte` crash fixed
- [x] Inventory status filter/report fixed (`stockStatus` is a virtual)
- [x] Coupon release only when this order really redeemed it
- [x] Coupon limits (global + per-user) enforced atomically at order creation
- [x] Atomic cancellation, with stock restored exactly once (works for legacy orders too)
- [x] Admin status changes go through a transition map and shared lifecycle logic
- [x] Unpaid online orders can't be confirmed, packed, shipped, or have shipments created
- [x] Admin review creation crash fixed; edited reviews go back to moderation
- [x] Checkout idempotency key (unique per user); duplicate clicks reuse the order
- [x] Payment retry endpoint `POST /api/payment/razorpay/retry/:orderNumber`
- [x] Stale unpaid orders expire (default 60 min), releasing coupons
- [x] Cart quantity conversion, integer-only, max 99
- [x] Refresh cookie SameSite/Domain configurable; refresh/logout require `X-Requested-With`
- [x] CORS: exact allowlist + opt-in `CORS_ORIGIN_PATTERNS`; no localhost in production; 403 not 500
- [x] Address validation on create and update
- [x] `/api/health` hides infrastructure details unless `x-health-token` matches
- [x] `trust proxy` + realistic rate limits; failed-login-only auth limiter; webhooks exempt
- [x] Body limit 1 MB by default, 15 MB only on admin image write routes; 413/400 for bad bodies
- [x] Error handler: no internal messages leaked in production; data payloads for 409s
- [x] Pagination metadata was being dropped by `sendSuccess`; fixed (all admin lists)
- [x] Coupon/banner admin updates whitelisted; banner links can't be `javascript:`
- [x] Admin product edit loads a full product via `GET /api/admin/products/:id` (cost price was being reset to 0)
- [x] Inline base64 images served from `/api/media/...` with immutable caching (public responses only)
- [x] Login timing equalised; malformed auth bodies → 400
- [x] Legacy `generateToken.js` removed; legacy test scripts can't connect to a real DB (`testDbGuard.js`)
- [x] All 10 legacy test scripts pass (updated where they asserted old insecure behaviour)

## Phase 3: Customer UI/UX
- [ ] Design system (tokens, components) based on the logo: emerald, gold, cream
- [ ] Header, footer, mobile menu
- [ ] Home
- [ ] Product card, listing, category, search, filters, sort, pagination
- [ ] Product details split into components
- [ ] Cart, checkout, payment success/failure with retry
- [ ] Orders, order detail/tracking, profile and addresses, wishlist, notifications
- [ ] Login, register, forgot/reset password

## Phase 4: Admin UI/UX
## Phase 5: Performance
- [x] Razorpay script loaded only at checkout (was render-blocking on every page)
- [x] Catalog responses no longer embed base64 images; card listings send ≤ 2 images
## Phase 6–9: Testing, responsiveness, quality, verification
