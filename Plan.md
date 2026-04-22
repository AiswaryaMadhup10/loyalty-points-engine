# Implementation Plan: Loyalty Points with Multiplier Days

## 1. Objective
Implement loyalty point calculation where purchases convert to points, and selected days apply a multiplier bonus.

## 2. Scope and Architecture
- Frontend: Angular application for transaction entry, display of calculated points, and user feedback.
- Backend: API service that performs authoritative point calculations based on business rules.
- Separation of concerns:
  - Frontend handles input validation, UX, and API integration.
  - Backend handles multiplier-day lookup and points calculation logic.

## 3. User Story Mapping
As a loyal customer, I want my purchases to be converted into points, with special multiplier bonuses on certain days.

## 4. Functional Requirements
1. Capture transaction amount and transaction date.
2. Check if transaction date falls on a configured multiplier day.
3. Apply normal points rule for non-multiplier days.
4. Apply multiplier rule for multiplier days.
5. Return and display per-transaction points and total points.

## 5. Business Rules
- Base rule: 1 point per $1 spent.
- Multiplier-day rule: if transaction date day-of-week matches configured multiplier day, apply multiplier (example: x3).
- Calculation order (mandatory):
  1. Determine transaction day from date.
  2. Check day against multiplier configuration.
  3. Calculate points using matched rule.

## 6. Frontend Plan (Angular)
1. UI/Component updates
- Extend transaction form to include:
  - `amount` (number)
  - `transactionDate` (date)
- Show transaction list and computed points per row.
- Show aggregated total points.

2. Models and interfaces
- Add/confirm model fields:
  - `Transaction { amount: number; date: string; points?: number }`
- Add response model:
  - `PointsResult { transactionPoints: number[]; totalPoints: number }`

3. Service integration
- Create/update Angular service method:
  - `POST /api/loyalty/calculate`
  - Request: transactions array
  - Response: points details and total

4. Client-side validation
- Amount must be greater than 0.
- Date is required and must be valid ISO date.
- Prevent submission when validation fails.

5. Frontend tests
- Component test: form validation and rendering of calculated results.
- Service test: correct request payload and response mapping.

## 7. Backend Plan (API)
1. Endpoint design
- `POST /api/loyalty/calculate`
- Input:
  - `transactions: [{ amount: number, date: string }]`
- Output:
  - `transactionPoints: number[]`
  - `totalPoints: number`

2. Configuration
- Define multiplier config (example):
  - `multiplierDays: ["Tuesday"]`
  - `multiplierValue: 3`

3. Calculation service
- For each transaction:
  - Parse date.
  - Resolve day-of-week.
  - Check if day is in `multiplierDays`.
  - Points = `amount` (normal) or `amount * multiplierValue` (multiplier day).
- Sum all transaction points into `totalPoints`.

4. Error handling
- Reject invalid amounts or invalid/missing dates with `400 Bad Request`.
- Return clear validation messages.

5. Backend tests
- Unit tests for calculation service:
  - Non-multiplier day
  - Multiplier day
  - Mixed transactions
  - Invalid input
- Integration test for endpoint response contract.

## 8. Acceptance Criteria Coverage
Acceptance Criterion:
- The system must check the transaction date against multiplier days before calculating points.

Verification approach:
- Unit test explicitly asserts date/day check happens prior to multiplier application.
- Integration test validates points output for mixed transaction days.

## 9. Required Test Case
Input:
- Transaction 1: $50 on Thursday
- Transaction 2: $20 on Tuesday (multiplier day, x3)

Expected calculation:
- Thursday: `50` points
- Tuesday: `20 * 3 = 60` points
- Total: `50 + 60 = 110` points

Expected Result:
- `110 points`

## 10. Implementation Sequence
1. Finalize backend API contract and multiplier configuration.
2. Implement calculation logic and backend unit tests.
3. Implement API endpoint and integration tests.
4. Update Angular models/services.
5. Update Angular component UI and validation.
6. Add frontend unit tests.
7. Run end-to-end verification with the required test case.

## 11. Definition of Done
- All acceptance criteria are satisfied.
- Required test case returns exactly `110 points`.
- Frontend and backend tests pass.
- API contract is documented and used by Angular service.