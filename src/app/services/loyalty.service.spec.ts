import { TestBed } from '@angular/core/testing';
import { LoyaltyService } from './loyalty.service';
import { Transaction } from '../models/transaction.model';

describe('LoyaltyService', () => {
	let service: LoyaltyService;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(LoyaltyService);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});

	it('should apply base points on non-multiplier days', () => {
		const transaction: Transaction = {
			amount: 50,
			date: '2026-04-23' // Thursday
		};

		expect(service.calculateTransactionPoints(transaction)).toBe(50);
	});

	it('should apply multiplier points on multiplier days', () => {
		const transaction: Transaction = {
			amount: 20,
			date: '2026-04-21' // Tuesday
		};

		expect(service.calculateTransactionPoints(transaction)).toBe(60);
	});

	it('should check transaction date against multiplier days before calculating points', () => {
		const tuesdayTransaction: Transaction = {
			amount: 20,
			date: '2026-04-21' // Tuesday
		};
		const thursdayTransaction: Transaction = {
			amount: 20,
			date: '2026-04-23' // Thursday
		};

		expect(service.calculateTransactionPoints(tuesdayTransaction)).toBe(60);
		expect(service.calculateTransactionPoints(thursdayTransaction)).toBe(20);
	});

	it('should total 110 points for $50 on Thursday and $20 on Tuesday', () => {
		const transactions: Transaction[] = [
			{ amount: 50, date: '2026-04-23' }, // Thursday
			{ amount: 20, date: '2026-04-21' } // Tuesday
		];

		expect(service.calculateTotalPoints(transactions)).toBe(110);
	});
});
