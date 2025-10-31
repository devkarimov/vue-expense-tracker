import type { Transaction } from '../types/transaction';

export function exportTransactionsToJson(transactions: Transaction[]): void {
  if (!transactions.length) {
    console.warn('No transactions to export');
    return;
  }

  const json = JSON.stringify(transactions, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `transactions-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  
  setTimeout(() => URL.revokeObjectURL(url), 100);
}

export async function importTransactionsFromFile(file: File): Promise<Transaction[]> {
  if (!file.name.endsWith('.json')) {
    throw new Error(`Expected JSON file, got: ${file.name}`);
  }

  const content = await file.text();
  const parsed = JSON.parse(content);
  
  if (!Array.isArray(parsed)) {
    throw new Error('File must contain an array of transactions');
  }

  const valid: Transaction[] = [];
  const invalid: any[] = [];

  parsed.forEach((item, index) => {
    if (item && 
        typeof item.id === 'string' && 
        typeof item.amount === 'number' &&
        typeof item.date === 'string' &&
        typeof item.category === 'string' &&
        (item.type === 'income' || item.type === 'expense')) {
      valid.push(item);
    } else {
      invalid.push({ index, item });
    }
  });

  if (invalid.length > 0) {
    console.warn(`Skipped ${invalid.length} invalid entries:`, invalid);
  }

  if (valid.length === 0) {
    throw new Error('No valid transactions found in file');
  }

  return valid;
}
