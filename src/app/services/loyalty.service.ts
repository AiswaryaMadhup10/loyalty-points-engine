import { Injectable } from '@angular/core';
import { Transaction } from '../models/transaction.model';

@Injectable({
	providedIn: 'root'
})
export class LoyaltyService {
	private readonly dayMultipliers: Record<string, number> = {
		Tuesday: 3
	};

	/**
	 * Calculates points for a single transaction using the day-based multiplier.
	 */
	calculateTransactionPoints(transaction: Transaction): number {
		const multiplier = this.getMultiplierForDate(transaction.date);
		return transaction.amount * multiplier;
	}

	/**
	 * Calculates total points for a list of transactions.
	 */
	calculateTotalPoints(transactions: Transaction[]): number {
		return transactions.reduce(
			(total, transaction) => total + this.calculateTransactionPoints(transaction),
			0
		);
	}

	/**
	 * Returns the configured multiplier for the transaction date's day of week.
	 * Defaults to 1 when no multiplier is configured for that day.
	 */
	private getMultiplierForDate(date: string): number {
		const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
		return this.dayMultipliers[dayOfWeek] ?? 1;
	}
}
