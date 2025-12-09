import React, { useState, useEffect, useCallback } from 'react';
import { SummaryCards } from './components/SummaryCards';
import { TransactionList } from './components/TransactionList';
import { SpendingChart } from './components/Charts';
import { SmartEntry } from './components/SmartEntry';
import { Transaction } from './types';

// Initial mock data to populate if empty
const INITIAL_DATA: Transaction[] = [
  { id: '1', description: 'Monthly Salary', amount: 5000, type: 'income', category: 'Salary', date: new Date().toISOString() },
  { id: '2', description: 'Rent Payment', amount: 1500, type: 'expense', category: 'Housing', date: new Date().toISOString() },
  { id: '3', description: 'Grocery Run', amount: 150.50, type: 'expense', category: 'Food', date: new Date().toISOString() },
];

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isSmartEntryOpen, setIsSmartEntryOpen] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('budget_transactions');
    if (saved) {
      try {
        setTransactions(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse transactions", e);
        setTransactions(INITIAL_DATA);
      }
    } else {
      setTransactions(INITIAL_DATA);
    }
  }, []);

  // Save to local storage whenever transactions change
  useEffect(() => {
    localStorage.setItem('budget_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = useCallback((transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = {
      ...transaction,
      id: crypto.randomUUID(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-indigo-600 text-white shadow-lg sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Budget Flow 💰</h1>
            <p className="text-indigo-200 text-xs hidden sm:block">Powered by Gemini 2.5 Flash</p>
          </div>
          <button
            onClick={() => setIsSmartEntryOpen(true)}
            className="bg-white text-indigo-600 hover:bg-indigo-50 font-semibold py-2 px-4 rounded-lg shadow-sm transition-colors duration-200 flex items-center gap-2 text-sm sm:text-base"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
            </svg>
            Add Transaction
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        
        {/* Summary Cards */}
        <section>
          <SummaryCards transactions={transactions} />
        </section>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Charts */}
          <section className="lg:col-span-1 space-y-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-bold text-slate-800 mb-4">Expense Breakdown</h2>
              <div className="h-64 w-full">
                <SpendingChart transactions={transactions} />
              </div>
            </div>
            
            <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                <h3 className="font-semibold text-indigo-900 mb-2">💡 Quick Tip</h3>
                <p className="text-sm text-indigo-700">
                  Use the "Add Transaction" button to try out the AI features. You can upload a receipt image or just type "Lunch at Mario's for $25" and Gemini will handle the rest!
                </p>
            </div>
          </section>

          {/* Right Column: Transaction List */}
          <section className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h2 className="text-lg font-bold text-slate-800">Recent Transactions</h2>
                <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">{transactions.length} items</span>
              </div>
              <TransactionList transactions={transactions} onDelete={deleteTransaction} />
            </div>
          </section>
        </div>

      </main>

      {/* Smart Entry Modal */}
      {isSmartEntryOpen && (
        <SmartEntry 
          onClose={() => setIsSmartEntryOpen(false)} 
          onAdd={addTransaction} 
        />
      )}
    </div>
  );
}