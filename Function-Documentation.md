# Function Documentation

## Purpose
This document describes each function and method currently implemented across the TypeScript files in this project.

## src/main.ts

### bootstrapApplication(AppComponent, appConfig)
- Type: Angular bootstrap function call.
- Responsibility: Starts the Angular application using AppComponent and app-level configuration.
- Inputs:
  - AppComponent: root standalone component.
  - appConfig: application providers and router configuration.
- Output:
  - A Promise that resolves when bootstrap succeeds.

### catch((err) => console.error(err))
- Type: Promise error handler callback.
- Responsibility: Logs bootstrap errors to the browser console.
- Input:
  - err: runtime bootstrap error.
- Output:
  - No return value used by the app.

## src/app/app.component.ts
- No class methods are currently defined in AppComponent.

## src/app/app.config.ts

### provideZoneChangeDetection({ eventCoalescing: true })
- Type: Angular provider factory function call.
- Responsibility: Configures zone change detection optimization.
- Input:
  - eventCoalescing set to true.
- Output:
  - Provider configuration entry.

### provideRouter(routes)
- Type: Angular provider factory function call.
- Responsibility: Registers app routing with the routes constant.
- Input:
  - routes: route table from app.routes.ts.
- Output:
  - Provider configuration entry.

## src/app/app.routes.ts
- No custom functions are currently defined.
- routes is currently an empty route array.

## src/app/models/transaction.model.ts
- No functions are defined.
- Transaction is a data interface with amount and date fields.

## src/app/services/loyalty.service.ts

### calculateTransactionPoints(transaction)
- Visibility: public.
- Responsibility: Computes points for one transaction by applying the day multiplier.
- Input:
  - transaction.amount: purchase amount.
  - transaction.date: transaction date string.
- Output:
  - Number of points for the transaction.
- Flow:
  - Reads multiplier for transaction date using getMultiplierForDate.
  - Returns amount multiplied by that multiplier.

### calculateTotalPoints(transactions)
- Visibility: public.
- Responsibility: Computes total points for a list of transactions.
- Input:
  - transactions: array of transaction objects.
- Output:
  - Sum of points across all transactions.
- Flow:
  - Iterates via reduce.
  - Calls calculateTransactionPoints for each transaction.

### getMultiplierForDate(date)
- Visibility: private.
- Responsibility: Resolves multiplier from configured day names.
- Input:
  - date: transaction date string.
- Output:
  - Multiplier number for that weekday.
- Rules:
  - Tuesday maps to 3 in current configuration.
  - Any unconfigured day defaults to 1.

## src/app/app.component.spec.ts

### beforeEach(async () => { ... })
- Type: Jasmine setup hook.
- Responsibility: Configures and compiles AppComponent test module before each test.

### it('should create the app', () => { ... })
- Type: Jasmine test case function.
- Responsibility: Verifies AppComponent instance is created.

### it('should render the points calculator component', () => { ... })
- Type: Jasmine test case function.
- Responsibility: Verifies app template contains app-points-calculator.

## src/app/services/loyalty.service.spec.ts

### beforeEach(() => { ... })
- Type: Jasmine setup hook.
- Responsibility: Creates test injector and retrieves LoyaltyService instance.

### Test case functions
- should be created:
  - Verifies service instantiation.
- should apply base points on non-multiplier days:
  - Verifies 1x points behavior for Thursday.
- should apply multiplier points on multiplier days:
  - Verifies 3x points behavior for Tuesday.
- should check transaction date against multiplier days before calculating points:
  - Verifies different dates produce different multipliers.
- should total 110 points for $50 on Thursday and $20 on Tuesday:
  - Verifies acceptance scenario total equals 110.

## src/app/components/points-calculator/points-calculator.component.ts

### constructor(loyaltyService)
- Visibility: public.
- Responsibility: Injects LoyaltyService dependency used for point calculations.

### addTransaction()
- Visibility: public.
- Responsibility: Adds a transaction when form inputs are valid.
- Validation rules:
  - amount must be non-null and greater than zero.
  - date must be present.
- Side effects:
  - Pushes a transaction object into transactions array.
  - Resets amount to null and date to empty string.

### totalPoints
- Type: getter.
- Visibility: public.
- Responsibility: Returns aggregate points from all transactions.
- Output:
  - Number from LoyaltyService.calculateTotalPoints.

### pointsFor(transaction)
- Visibility: public.
- Responsibility: Returns points for a single transaction.
- Input:
  - transaction object.
- Output:
  - Number from LoyaltyService.calculateTransactionPoints.

## src/app/components/points-calculator/points-calculator.component.spec.ts

### beforeEach(() => { ... })
- Type: Jasmine setup hook.
- Responsibility: Creates a spy for LoyaltyService and initializes component.

### Test case functions
- should create:
  - Verifies component instantiation.
- should not add a transaction when amount is null:
  - Verifies validation block for null amount.
- should not add a transaction when amount is zero or negative:
  - Verifies validation block for non-positive values.
- should not add a transaction when date is missing:
  - Verifies validation block for missing date.
- should add a valid transaction and reset input fields:
  - Verifies addTransaction success path and reset behavior.
- should append transaction without removing existing entries:
  - Verifies addTransaction appends instead of replacing.
- totalPoints should delegate to LoyaltyService.calculateTotalPoints:
  - Verifies getter delegates and returns service result.
- pointsFor should delegate to LoyaltyService.calculateTransactionPoints:
  - Verifies method delegates and returns service result.
