# Question 1 — Booking Flow Test Cases

## 15 Prioritized Test Cases

| Priority | ID   | Test Case                               | Expected Result                      |
|----------|------|-----------------------------------------|--------------------------------------|
| P0       | TC1  | Complete booking with valid card        | Confirmation screen; booking created |
| P0       | TC2  | Declined card shows error               | Clear decline message; no booking    |
| P0       | TC3  | Empty required fields block progression | Validation errors; cannot proceed    |
| P0       | TC4  | No plan selected blocks progression     | Cannot proceed without plan          |
| P1       | TC5  | 3DS authentication flow                 | Booking after successful 3DS         |
| P1       | TC6  | Price match verification                | Total matches selected plan          |
| P1       | TC7  | Expired card rejection                  | "Your card has expired" error        |
| P1       | TC8  | Location selection validation           | Cannot proceed without location      |
| P1       | TC9  | Insufficient funds rejection            | Clean decline message                |
| P2       | TC10 | Invalid card number (Luhn)              | Client-side validation               |
| P2       | TC11 | Incorrect CVC rejection                 | CVC-specific error                   |
| P2       | TC12 | Date selection validation               | Cannot proceed without date          |
| P2       | TC13 | Time slot selection validation          | Cannot proceed without slots         |
| P2       | TC14 | Mobile viewport usability               | All CTAs accessible on mobile        |
| P2       | TC15 | Promo code field interaction            | Input accepts text; Apply Code works |

---

## Top 3 Test Cases

### TC1 — Happy Path
Covers entire stack: plan selection, member data, Stripe, backend charge, confirmation. A regression anywhere breaks revenue.

### TC2 — Declined Card Handling
Most common payment failure. Validates error messaging, retryability, and data integrity.

### TC3 — Required Fields Block Progression
Protects data integrity. Prevents incomplete bookings from moving forward.