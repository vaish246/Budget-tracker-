import React from 'react';
import { Transaction } from '../types';

interface SummaryCardsProps {
  transactions: Transaction[];
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ transactions }) => {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expenses;

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Income */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-green-500 flex flex-col">
        <span className="text-sm font-medium text-slate-500 uppercase tracking-wide">Total Income</span>
        <span className="text-3xl font-extrabold text-slate-800 mt-2">{formatCurrency(income)}</span>
      </div>

      {/* Expenses */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-red-500 flex flex-col">
        <span className="text-sm font-medium text-slate-500 uppercase tracking-wide">Total Expenses</span>
        <span className="text-3xl font-extrabold text-slate-800 mt-2">{formatCurrency(expenses)}</span>
      </div>

      {/* Balance */}
      <div className={`bg-white p-6 rounded-2xl shadow-sm border-t-4 flex flex-col ${balance >= 0 ? 'border-indigo-500' : 'border-orange-500'}`}>
        <span className="text-sm font-medium text-slate-500 uppercase tracking-wide">Net Balance</span>
        <span className={`text-3xl font-extrabold mt-2 ${balance >= 0 ? 'text-indigo-600' : 'text-orange-600'}`}>
          {formatCurrency(balance)}
        </span>
      </div>
    </div>
  );
};