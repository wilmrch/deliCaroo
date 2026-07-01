# Feature Spec: Suspended Basket

**Product area:** Social Entrepreneurship
**Status:** Draft v0.2
**Owner:** PM, Deliveroo
**Last updated:** 2026-07-01

---

## 1. Context & User Persona

Deliveroo customers today have no way to direct their spending toward people in need through the platform itself, even though they regularly order from restaurants that would be willing partners in a donation model. Inspired by the "suspended coffee" tradition (Naples' *caffè sospeso*), **Suspended Basket** lets a customer pay, at checkout, for an extra basket or item that is not delivered to them but instead routed to a local charitable association feeding destitute people (e.g. Les Restos du Cœur, L'Armée du Salut, Le Palais des Femmes).

This turns Deliveroo into a lightweight, recurring micro-donation channel embedded in an action people already do daily (ordering food), rather than asking them to visit a separate charity site. It also gives partner restaurants a low-effort way to participate in social impact, and gives Deliveroo a differentiated, purpose-driven brand story.

**Target personas:**
- **Donor customer** — an existing Deliveroo customer placing a normal order, who is offered the option to add a suspended basket to their cart.
- **Partner restaurant** — a restaurant that has opted into the program and agreed to prepare suspended baskets according to a pre-agreed spec (content, cost).
- **Partner association** — a vetted local charity (e.g. Les Restos du Cœur) that receives and redistributes suspended baskets to people in need.
- **Ops / Partnerships team (internal)** — Deliveroo staff who onboard restaurants and associations, manage collection logistics, and monitor the program.

**Primary KPI:** Number of suspended baskets purchased per month (total volume of meals funded). This is the headline success metric for the pilot.

**Secondary KPIs:**
- % of eligible orders that include a suspended basket add-on (attach rate).
- Number of active partner restaurants and associations.
- Brand/NPS lift attributable to the feature (qualitative, via survey).

---

## 2. User Stories

### Epic: Suspended Basket

- **AS A** donor customer, **WHEN** I check out an order from a participating restaurant, **I want** to add a suspended basket to my order **SO THAT** I can donate a meal to someone in need without leaving the app.
- **AS A** donor customer, **WHEN** I've purchased a suspended basket, **I want** to see confirmation of what my donation funded and which association it will go to **SO THAT** I trust my money reached its intended purpose.
- **AS A** donor customer, **WHEN** I open the Deliveroo app, **I want** to browse which restaurants near me participate in Suspended Basket **SO THAT** I can choose to support the program even without a specific craving.
- **AS A** partner restaurant owner, **WHEN** I receive suspended basket orders, **I want** them clearly flagged as separate from paid customer deliveries **SO THAT** my kitchen can prepare and route them correctly.
- **AS A** partner restaurant owner, **WHEN** the week/month ends, **I want** a summary of how many suspended baskets I fulfilled **SO THAT** I can report this as part of my own social impact and reconcile payment.
- **AS A** partner association coordinator, **WHEN** suspended baskets are ready, **I want** to know how many baskets are available, from which restaurant, and when to collect them **SO THAT** I can plan pickup and distribution.
- **AS A** Deliveroo Ops/Partnerships manager, **WHEN** I onboard a new restaurant or association, **I want** to configure their participation (basket price, capacity, collection method) **SO THAT** the program runs correctly without manual intervention per order.
- **AS A** Deliveroo Trust & Safety / Finance team member, **WHEN** suspended basket payments are processed, **I want** them handled through an auditable, separate accounting flow **SO THAT** donations are correctly tracked and reconciled with restaurant payouts.

---

## 3. Releases

### Release 1 — MVP: Manual pilot in one city
- Suspended basket offered as a fixed-price, fixed-content add-on (not a customizable basket) on the checkout page, restaurant page, or as a standalone "Donate a Meal" browsing entry point — only for a curated list of pilot restaurants.
- Each pilot restaurant partners with exactly **one** pre-assigned association.
- Suspended baskets purchased for a given restaurant are batched and collected once per day (end of day) by a Deliveroo rider, using the standard delivery flow, and delivered to the linked association's address. Riders are paid normally for this delivery; Deliveroo takes no commission on the suspended basket order itself.
- Customer sees confirmation of the associated charity after purchase.
- Basic Ops dashboard (internal, non-customer-facing) to see baskets sold per restaurant/day, for manual reconciliation and payout.

### Release 2 — Scale & self-serve
- Self-serve onboarding flow for restaurants to opt in/out and set their own suspended basket capacity per day.
- Association-facing view (web) to see and confirm baskets scheduled for pickup.
- Multiple associations per city, with routing logic based on geography/capacity.
- Customer-facing impact tracking (e.g. "You've funded 12 meals this year").

### Release 3 — Expansion
- Multi-country rollout.
- Corporate/gifting suspended baskets (businesses sponsoring baskets in bulk).
- Restaurant leaderboard / public recognition for top contributing restaurants.

> **Open question:** Release scope above is my own slicing proposal based on typical MVP practice — needs validation from Deliveroo leadership/Ops on what "manual pilot" logistics are actually feasible in a real city.

---

## 4. Acceptance Criteria

**Story: Donor adds a suspended basket at checkout**
- **GIVEN** I am ordering from a restaurant participating in Suspended Basket, **WHEN** I reach checkout, **THEN** I see an option to "Add a Suspended Basket – donate a meal for [price]" with the name of the receiving association.
- **GIVEN** I have added a suspended basket to my order, **WHEN** I view my cart, **THEN** the suspended basket appears as its own distinct line item with its own price, separate from my personal order items.
- **GIVEN** I am ordering from a restaurant that does NOT participate in Suspended Basket, **WHEN** I reach checkout, **THEN** no suspended basket option is shown.

**Story: Donor sees confirmation of impact**
- **GIVEN** I have completed checkout with a suspended basket in my order, **WHEN** I view my order confirmation, **THEN** I see a message confirming the basket will be donated to [Association Name], distinct from my delivery tracking.
- **GIVEN** I have purchased at least one suspended basket, **WHEN** I view my order history, **THEN** past suspended basket purchases are visible and labeled as donations, not as delivered items.

**Story: Restaurant fulfills suspended basket orders**
- **GIVEN** a suspended basket has been purchased for my restaurant, **WHEN** the order comes into my kitchen system, **THEN** it is clearly labeled "Suspended Basket – for [Association Name]" and flagged for end-of-day batch collection rather than immediate rider dispatch.
- **GIVEN** it is the end of the daily collection window, **WHEN** the assigned Deliveroo rider arrives for the batch pickup, **THEN** the restaurant has a single consolidated order showing the exact number of baskets to hand over, and the rider delivers them to the linked association's address like a standard delivery.

**Story: Ops configures a new partner restaurant**
- **GIVEN** I am an Ops manager onboarding a restaurant, **WHEN** I set up their Suspended Basket participation, **THEN** I can define basket price, daily capacity, and the linked association, and the option only appears to customers of that restaurant once configuration is complete.

---

## 5. Management Rules

1. A suspended basket is a **fixed-price, fixed-content** item defined per restaurant (not customizable by the customer) in Release 1.
2. A restaurant can only offer Suspended Basket if it has been explicitly onboarded/approved by Deliveroo Ops and linked to at least one vetted partner association.
3. Only associations vetted and approved by Deliveroo (legal/partnerships review) can be linked as a recipient. Customers cannot choose an arbitrary association.
4. Each restaurant has a configurable **daily/weekly cap** on the number of suspended baskets it can fulfill; once the cap is reached, the option is hidden or shows "sold out" for that period.
5. Suspended basket payments are processed through the normal Deliveroo checkout/payment flow but recorded in a **separate ledger category** from standard food orders, for accounting, tax, and audit purposes.
6. Deliveroo takes **0% platform commission** on suspended basket orders — 100% of the basket price funds the meal at the restaurant. Riders are paid their normal delivery fee for the batch collection/drop-off (this rider cost is a program cost to Deliveroo, not deducted from the donor's payment). No personal donor identity is shared with the restaurant or association beyond what's operationally required (e.g. order count), unless the donor opts in to being acknowledged.
7. Suspended baskets are **not delivered to the donor**. Instead, all suspended baskets purchased for a given restaurant on a given day are batched into a single end-of-day collection, delivered by a Deliveroo rider to the linked association's address via the standard delivery flow.
8. Suspended basket line items are excluded from normal delivery time estimates and real-time delivery tracking shown to the donor (since they are not delivered to the donor); they still generate a single rider-assigned delivery job at the batch level.
9. Refunds/cancellations: a suspended basket can be cancelled by the customer only before the restaurant has started preparing it, consistent with existing Deliveroo order-cancellation rules for food items.

> **Open question:** Exact fee structure (whether Deliveroo takes a platform cut on suspended baskets, or passes through 100%) is not defined in the source material and needs a decision from Finance/Legal.

---

## 6. Edge Cases

- If a restaurant goes offline or closes mid-day after suspended baskets have already been purchased but not yet prepared, **then** those orders are auto-cancelled and refunded to the donor, with an apology/reassurance message.
- If the assigned rider cannot complete the end-of-day batch delivery (e.g. no rider available, association is closed/unreachable on arrival), **then** the order follows the same failed-delivery handling as a standard Deliveroo delivery (reattempt, or escalate to Ops) — a specific reattempt window for suspended baskets still needs to be defined.
- If a customer attempts to add multiple suspended baskets to a single order, **then** the system allows it up to the restaurant's remaining daily capacity, decrementing capacity per unit purchased.
- If a restaurant's daily cap is reached mid-checkout (race condition between two customers), **then** the second customer's suspended basket add-on fails gracefully with a clear "sold out for today" message and their order proceeds without it.
- If a customer orders only a suspended basket with no personal food items in the cart, **then** this should be explicitly supported (donation-only order) since it maximizes the accessibility of the "just donate" use case.
- If an association is later disqualified/removed as a partner (e.g. fails a compliance review), **then** all restaurants linked to it must be reassigned or paused until a new association is linked, and this must not silently leave "orphaned" baskets.

---

## 7. Out of Scope

- Customer-selectable, fully customizable basket contents (Release 1 is fixed-content only).
- Customer choice of which specific association receives their donation (association is pre-linked per restaurant).
- New dedicated delivery/logistics tooling for associations (Release 1 relies on manual/existing pickup arrangements).
- Tax-deductible donation receipts for customers — confirmed deferred; not built in MVP, would require legal/fiscal setup to be scoped separately if the program scales.
- Corporate or bulk gifting of suspended baskets (deferred to Release 3).
- Multi-country/multi-currency support (Release 1 is single-city pilot).

---

## 8. Designs & Workflow Diagrams

No designs or prototypes exist yet — this spec was written directly from the feature concept without a linked Figma/prototype.

> **Open question:** A checkout-flow mock and a simple restaurant→association pickup flow diagram should be produced before engineering scoping, particularly to clarify the physical/logistics handoff in Management Rule 7.

---

## 9. Tracking

| Event | Trigger | Key properties | Success metric served |
|---|---|---|---|
| `suspended_basket_added_to_cart` | Customer adds a suspended basket to their cart | `restaurant_id`, `basket_price`, `association_id` | Attach rate |
| `suspended_basket_purchased` | Order containing a suspended basket completes payment | `restaurant_id`, `association_id`, `basket_count`, `order_id` | Baskets purchased per month |
| `suspended_basket_fulfilled` | Rider completes the end-of-day batch delivery to the association | `restaurant_id`, `association_id`, `basket_count`, `rider_id` | Program reliability / fulfillment rate |
| `suspended_basket_restaurant_opted_in` | A restaurant completes onboarding to the program | `restaurant_id`, `association_id`, `daily_cap` | Active partner restaurants |

---

## 10. Rollout Plan

- **Alpha:** 1 city, single-digit number of hand-picked partner restaurants and one association (e.g. one Les Restos du Cœur branch), manual Ops oversight of every order, feature flagged to internal/employee test accounts only.
- **Beta:** Same city, opened to all real customers, restaurant list expanded to a few dozen, basic Ops dashboard live, feedback loop with the association on logistics.
- **Stable:** Expansion to additional cities within the pilot country, self-serve restaurant onboarding (Release 2 scope), public marketing push.

---

## 11. Testing Plan

- Functional: verify suspended basket add-on appears only for eligible restaurants, respects capacity caps, and processes payment correctly through the standard checkout flow.
- Accounting: verify suspended basket payments are recorded in the separate ledger category and reconcile correctly against restaurant payouts.
- Ops: verify restaurant-side order labeling clearly distinguishes suspended baskets from deliverable orders, with no risk of a rider being dispatched for one.
- Tracking: verify all four events above fire with correct properties in a staging environment before Alpha.
- UX: manual walkthrough of the full donor journey (browse → add to cart → checkout → confirmation → order history) to confirm the donation is clearly communicated at every step and cannot be confused with a normal delivery.

---

## Open Questions Summary

**Resolved (2026-07-01, with PM):**
- ~~Official KPIs~~ — Primary KPI confirmed as baskets purchased/month (Section 1).
- ~~Fee structure~~ — Deliveroo takes 0% commission on suspended basket orders; riders paid normally for the batch delivery leg (Section 5).
- ~~Collection/delivery model~~ — Confirmed as a rider-delivered, end-of-day batch flow via the standard delivery system, not association self-pickup (Sections 3, 4, 5, 6).
- ~~Tax-deductible receipts~~ — Confirmed deferred/out of scope for MVP (Section 7).

**Still open:**
1. Confirmed release-slicing feasibility for the pilot city and its rider/Ops capacity to absorb a daily zero-commission batch delivery (Section 3).
2. Reattempt/escalation window if the end-of-day batch delivery fails (e.g. association closed on arrival) — needs a defined SLA (Section 6).
3. Designs/prototypes do not yet exist and should be produced before engineering scoping, particularly the restaurant-side "batch ready for pickup" screen and the rider's batch-delivery job view (Section 8).
