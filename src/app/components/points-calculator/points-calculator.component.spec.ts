/// <reference types="jasmine" />

import { PointsCalculatorComponent } from './points-calculator.component';
import { LoyaltyService } from '../../services/loyalty.service';
import { Transaction } from '../../models/transaction.model';

describe('PointsCalculatorComponent', () => {
  let component: PointsCalculatorComponent;
  let loyaltyServiceSpy: jasmine.SpyObj<LoyaltyService>;

  beforeEach(() => {
    loyaltyServiceSpy = jasmine.createSpyObj<LoyaltyService>('LoyaltyService', [
      'calculateTotalPoints',
      'calculateTransactionPoints'
    ]);

    component = new PointsCalculatorComponent(loyaltyServiceSpy);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not add a transaction when amount is null', () => {
    component.amount = null;
    component.date = '2026-04-21';

    component.addTransaction();

    expect(component.transactions.length).toBe(0);
  });

  it('should not add a transaction when amount is zero or negative', () => {
    component.amount = 0;
    component.date = '2026-04-21';
    component.addTransaction();

    component.amount = -10;
    component.date = '2026-04-21';
    component.addTransaction();

    expect(component.transactions.length).toBe(0);
  });

  it('should not add a transaction when date is missing', () => {
    component.amount = 50;
    component.date = '';

    component.addTransaction();

    expect(component.transactions.length).toBe(0);
  });

  it('should add a valid transaction and reset input fields', () => {
    component.amount = 50;
    component.date = '2026-04-23';

    component.addTransaction();

    expect(component.transactions).toEqual([{ amount: 50, date: '2026-04-23' }]);
    expect(component.amount).toBeNull();
    expect(component.date).toBe('');
  });

  it('should append transaction without removing existing entries', () => {
    component.transactions = [{ amount: 20, date: '2026-04-21' }];
    component.amount = 35;
    component.date = '2026-04-22';

    component.addTransaction();

    expect(component.transactions).toEqual([
      { amount: 20, date: '2026-04-21' },
      { amount: 35, date: '2026-04-22' }
    ]);
  });

  it('totalPoints should delegate to LoyaltyService.calculateTotalPoints', () => {
    const existing: Transaction[] = [
      { amount: 50, date: '2026-04-23' },
      { amount: 20, date: '2026-04-21' }
    ];
    component.transactions = existing;
    loyaltyServiceSpy.calculateTotalPoints.and.returnValue(110);

    const total = component.totalPoints;

    expect(loyaltyServiceSpy.calculateTotalPoints).toHaveBeenCalledWith(existing);
    expect(total).toBe(110);
  });

  it('pointsFor should delegate to LoyaltyService.calculateTransactionPoints', () => {
    const transaction: Transaction = { amount: 20, date: '2026-04-21' };
    loyaltyServiceSpy.calculateTransactionPoints.and.returnValue(60);

    const points = component.pointsFor(transaction);

    expect(loyaltyServiceSpy.calculateTransactionPoints).toHaveBeenCalledWith(transaction);
    expect(points).toBe(60);
  });
});