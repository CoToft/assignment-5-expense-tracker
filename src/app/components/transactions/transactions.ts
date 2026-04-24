import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TransactionService, Transaction } from '../../services/transaction.service';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transactions.html',
  styleUrls: ['./transactions.css']
})
export class Transactions implements OnInit {

  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];

  filterCategory = '';
  filterType = '';

  newTransaction: Transaction = {
    amount: 0,
    category: '',
    date: '',
    notes: '',
    type: 'expense'
  };

  constructor(private transactionService: TransactionService) {}

  ngOnInit() {
    this.transactionService.getTransactions().subscribe(data => {
      this.transactions = data;
      this.filteredTransactions = data;
      this.applyFilters();
    });
  }

  addTransaction() {
    this.transactionService.addTransaction(this.newTransaction).then(() => {
      this.newTransaction = {
        amount: 0,
        category: '',
        date: '',
        notes: '',
        type: 'expense'
      };
    });
  }

  deleteTransaction(id: string) {
    this.transactionService.deleteTransaction(id);
  }

  applyFilters() {
    this.filteredTransactions = this.transactions.filter(t => {
      const matchesCategory =
        !this.filterCategory ||
        t.category.toLowerCase().includes(this.filterCategory.toLowerCase());

      const matchesType =
        !this.filterType || t.type === this.filterType;

      return matchesCategory && matchesType;
    });
  }
}