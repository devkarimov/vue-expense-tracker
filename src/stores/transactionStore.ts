import { defineStore } from 'pinia';
import type { Transaction, TransactionFilters, BalanceSummary, TransactionUpdate } from '../types/transaction';
import { ref, computed } from 'vue';

const STORAGE_KEY = 'transactions';

function loadTransactions(): Transaction[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  
  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load transactions from localStorage:', error);
    return [];
  }
}

function saveTransactions(transactions: Transaction[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    console.error('Failed to save transactions:', error);
  }
}

export const useTransactionStore = defineStore('transaction', () => {
  const transactions = ref<Transaction[]>(loadTransactions());

  const balance = computed<BalanceSummary>(() => {
    let totalIncome = 0;
    let totalExpense = 0;

    for (const transaction of transactions.value) {
      if (transaction.type === 'income') {
        totalIncome += transaction.amount;
      } else {
        totalExpense += transaction.amount;
      }
    }

    return {
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
    };
  });

  function add(transaction: Transaction) {
    transactions.value.push(transaction);
    saveTransactions(transactions.value);
  }

  function update(id: string, updates: TransactionUpdate) {
    const transaction = transactions.value.find(tx => tx.id === id);
    if (!transaction) {
      console.warn(`Transaction ${id} not found for update`);
      return;
    }
    
    if (updates.type !== undefined) transaction.type = updates.type;
    if (updates.date !== undefined) transaction.date = updates.date;
    if (updates.category !== undefined) transaction.category = updates.category;
    if (updates.amount !== undefined) transaction.amount = updates.amount;
    if (updates.comment !== undefined) transaction.comment = updates.comment;
    
    saveTransactions(transactions.value);
  }

  function remove(id: string) {
    const initialLength = transactions.value.length;
    transactions.value = transactions.value.filter(tx => tx.id !== id);
    
    if (transactions.value.length === initialLength) {
      console.warn(`Transaction ${id} not found for deletion`);
      return;
    }
    
    saveTransactions(transactions.value);
  }

  function setAll(newTransactions: Transaction[]) {
    transactions.value = newTransactions;
    saveTransactions(transactions.value);
  }

  function filter(filters: TransactionFilters): Transaction[] {
    return transactions.value.filter(tx => {
      if (filters.type && tx.type !== filters.type) return false;
      if (filters.date && !tx.date.startsWith(filters.date)) return false;
      
      if (filters.category) {
        const categoryLower = tx.category.toLowerCase();
        const filterLower = filters.category.toLowerCase();
        if (!categoryLower.includes(filterLower)) return false;
      }
      
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesComment = tx.comment?.toLowerCase().includes(searchLower);
        const matchesCategory = tx.category.toLowerCase().includes(searchLower);
        if (!matchesComment && !matchesCategory) return false;
      }
      
      return true;
    });
  }

  return {
    transactions,
    balance,
    add,
    update,
    remove,
    setAll,
    filter,
  };
});

