import { Routes } from '@angular/router';
import { Transactions } from './components/transactions/transactions';
import { Dashboard } from './components/dashboard/dashboard';

export const routes: Routes = [
  { path: '', component: Transactions },
  { path: 'dashboard', component: Dashboard }
];