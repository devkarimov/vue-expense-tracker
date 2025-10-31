export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;
  category: string;
  amount: number;
  type: TransactionType;
  comment?: string;
}

export interface TransactionFilters {
  type?: TransactionType | '';
  date?: string;
  category?: string;
  search?: string;
}

export type TransactionUpdate = Omit<Partial<Transaction>, 'id'>;

export interface BalanceSummary {
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
}

