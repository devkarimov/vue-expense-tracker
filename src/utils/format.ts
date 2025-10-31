const currencyFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'UZS',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat('ru-RU', { 
  year: 'numeric', 
  month: 'short', 
  day: '2-digit' 
});

export function formatCurrency(amount: number): string {
  if (!Number.isFinite(amount)) {
    console.warn('Invalid amount for formatting:', amount);
    return '0 UZS';
  }
  return currencyFormatter.format(amount);
}

export function formatISODate(isoDate: string): string {
  if (!isoDate) return 'Нет даты';
  
  const date = new Date(isoDate);
  if (!Number.isFinite(date.getTime())) {
    console.warn('Invalid date string:', isoDate);
    return isoDate;
  }
  
  return dateFormatter.format(date);
}
