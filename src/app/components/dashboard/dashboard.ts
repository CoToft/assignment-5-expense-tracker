import { Component, OnInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { TransactionService, Transaction } from '../../services/transaction.service';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {

  constructor(private transactionService: TransactionService) {}

  ngOnInit() {
    this.transactionService.getTransactions().subscribe(data => {
      this.createCharts(data);
    });
  }

  createCharts(transactions: Transaction[]) {
    const categoryTotals: any = {};
    let incomeTotal = 0;
    let expenseTotal = 0;

    transactions.forEach(t => {
      // Pie chart data
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;

      // Bar chart data
      if (t.type === 'income') {
        incomeTotal += t.amount;
      } else {
        expenseTotal += t.amount;
      }
    });

    // Pie Chart
    new Chart('pieChart', {
      type: 'pie',
      data: {
        labels: Object.keys(categoryTotals),
        datasets: [{
          data: Object.values(categoryTotals)
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });

    // Bar Chart
    new Chart('barChart', {
      type: 'bar',
      data: {
        labels: ['Income', 'Expense'],
        datasets: [{
          label: 'Amount',
          data: [incomeTotal, expenseTotal]
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  }
}