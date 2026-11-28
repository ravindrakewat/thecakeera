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

## Phase 3: Customer UI/UX (done)
- [x] Design system (tokens, components) from the logo palette: emerald, gold, cream
- [x] Header, mobile drawer, announcement bar, footer (settings-driven delivery threshold)
- [x] Home, shop, category, search (shared URL-driven CatalogView, filters, sort, pagination)
- [x] Product page split into components (gallery, buy box, info, reviews), sticky mobile bar
- [x] Cart, checkout (idempotent, retry), order success, payment failed with retry
- [x] Order history, order detail with tracking, cancel, pay now, invoice, reviews
- [x] Profile with addresses and password change
- [x] Login, register, forgot/reset password (SMTP optional), wishlist, notifications, 404
- [x] Verified in Chrome at 390px and 1280px: no console errors, no horizontal overflow;
      end-to-end COD order placed through the UI

## Phase 4: Admin UI/UX (done)
- [x] New shell: grouped, collapsible sidebar (drawer on mobile), top bar, skip link
- [x] Shared admin kit: PageHeader, StatCard, DataTable (cards on mobile), URL-synced search/filters/pagination, toasts, confirm dialogs
- [x] Dashboard with revenue chart (accessible SVG, hover tooltips, data table)
- [x] Orders + order detail (only valid next steps offered; shipment create/dispatch/deliver; cash collected; refunds)
- [x] Products (list + one shared create/edit form with image manager, GST/HSN), categories, inventory (inline stock edit)
- [x] Customers + detail, coupons, reviews moderation, banners, payments (new), shipments, invoices, reports (CSV export), settings (incl. invoice address & GST state codes)
- [x] Verified in Chrome: all 15 admin pages load without errors; product creation and full COD fulfilment flow pass through the UI

## Remaining
- [ ] Lighthouse/performance pass and image format optimisation for very large catalogues
- [ ] Optional: Razorpay refund API from admin (refunds are currently issued in the Razorpay dashboard)
- [ ] Frontend unit tests and ESLint/Prettier + CI workflow
