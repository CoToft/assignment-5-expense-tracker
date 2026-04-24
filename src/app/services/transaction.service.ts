import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface Transaction {
  id?: string;
  amount: number;
  category: string;
  date: string;
  notes: string;
  type: string; // income or expense
}

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  constructor(private firestore: Firestore) {}

  // CREATE
  addTransaction(transaction: Transaction) {
    const ref = collection(this.firestore, 'transactions');
    return addDoc(ref, transaction);
  }

  // READ
  getTransactions(): Observable<Transaction[]> {
    const ref = collection(this.firestore, 'transactions');
    return collectionData(ref, { idField: 'id' }) as Observable<Transaction[]>;
  }

  // UPDATE
  updateTransaction(id: string, data: any) {
    const ref = doc(this.firestore, `transactions/${id}`);
    return updateDoc(ref, data);
  }

  // DELETE
  deleteTransaction(id: string) {
    const ref = doc(this.firestore, `transactions/${id}`);
    return deleteDoc(ref);
  }
}