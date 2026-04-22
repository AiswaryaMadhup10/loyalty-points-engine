import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Transaction } from '../../models/transaction.model';
import { LoyaltyService } from '../../services/loyalty.service';

@Component({
  selector: 'app-points-calculator',
  imports: [FormsModule],
  templateUrl: './points-calculator.component.html',
  styleUrl: './points-calculator.component.css'
})
export class PointsCalculatorComponent {
  amount: number | null = null;
  date = '';
  transactions: Transaction[] = [];

  constructor(private readonly loyaltyService: LoyaltyService) {}

  addTransaction(): void {
    if (this.amount === null || this.amount <= 0 || !this.date) {
      return;
    }

    this.transactions.push({
      amount: this.amount,
      date: this.date
    });

    this.amount = null;
    this.date = '';
  }

  get totalPoints(): number {
    return this.loyaltyService.calculateTotalPoints(this.transactions);
  }

  pointsFor(transaction: Transaction): number {
    return this.loyaltyService.calculateTransactionPoints(transaction);
  }
}
