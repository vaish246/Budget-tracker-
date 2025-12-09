export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string; // ISO String
}

export enum Category {
  FOOD = 'Food',
  HOUSING = 'Housing',
  TRANSPORT = 'Transport',
  UTILITIES = 'Utilities',
  SHOPPING = 'Shopping',
  ENTERTAINMENT = 'Entertainment',
  HEALTH = 'Health',
  SALARY = 'Salary',
  INVESTMENT = 'Investment',
  GIFT = 'Gift',
  OTHER = 'Other',
}

export interface SmartEntryResponse {
  transactions: Array<Omit<Transaction, 'id'>>;
}
