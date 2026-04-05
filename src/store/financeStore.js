import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const categories = [
  'Food & Dining',
  'Shopping',
  'Transportation',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Education',
  'Travel',
  'Investments',
  'Salary',
  'Freelance',
  'Other'
];

const useFinanceStore = create(
  persist(
    (set, get) => ({
      transactions: [
        {
          id: 1,
          date: '2024-01-15',
          amount: 3000,
          category: 'Salary',
          type: 'income',
          description: 'Monthly salary'
        },
        {
          id: 2,
          date: '2024-01-16',
          amount: 150,
          category: 'Food & Dining',
          type: 'expense',
          description: 'Grocery shopping'
        },
        {
          id: 3,
          date: '2024-01-17',
          amount: 50,
          category: 'Transportation',
          type: 'expense',
          description: 'Gas refill'
        },
        {
          id: 4,
          date: '2024-01-18',
          amount: 200,
          category: 'Entertainment',
          type: 'expense',
          description: 'Movie and dinner'
        },
        {
          id: 5,
          date: '2024-01-19',
          amount: 1200,
          category: 'Freelance',
          type: 'income',
          description: 'Freelance project'
        }
      ],
      
      userRole: 'admin', // 'viewer' or 'admin'
      
      filters: {
        search: '',
        type: 'all', // 'all', 'income', 'expense'
        category: 'all',
        sortBy: 'date', // 'date', 'amount'
        sortOrder: 'desc' // 'asc', 'desc'
      },

      darkMode: false,

      // Actions
      addTransaction: (transaction) => {
        const newTransaction = {
          ...transaction,
          id: Date.now(),
          date: transaction.date || new Date().toISOString().split('T')[0]
        };
        set((state) => ({
          transactions: [...state.transactions, newTransaction]
        }));
      },

      updateTransaction: (id, updatedTransaction) => {
        set((state) => ({
          transactions: state.transactions.map((transaction) =>
            transaction.id === id ? { ...transaction, ...updatedTransaction } : transaction
          )
        }));
      },

      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter((transaction) => transaction.id !== id)
        }));
      },

      setUserRole: (role) => {
        set({ userRole: role });
      },

      setFilters: (filters) => {
        set((state) => ({
          filters: { ...state.filters, ...filters }
        }));
      },

      toggleDarkMode: () => {
        set((state) => ({ darkMode: !state.darkMode }));
      },

      // Computed values
      getTotalBalance: () => {
        const { transactions } = get();
        return transactions.reduce((balance, transaction) => {
          return transaction.type === 'income' 
            ? balance + transaction.amount 
            : balance - transaction.amount;
        }, 0);
      },

      getTotalIncome: () => {
        const { transactions } = get();
        return transactions
          .filter(transaction => transaction.type === 'income')
          .reduce((total, transaction) => total + transaction.amount, 0);
      },

      getTotalExpenses: () => {
        const { transactions } = get();
        return transactions
          .filter(transaction => transaction.type === 'expense')
          .reduce((total, transaction) => total + transaction.amount, 0);
      },

      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        
        return transactions
          .filter(transaction => {
            // Search filter
            if (filters.search) {
              const searchLower = filters.search.toLowerCase();
              return (
                transaction.description?.toLowerCase().includes(searchLower) ||
                transaction.category.toLowerCase().includes(searchLower) ||
                transaction.amount.toString().includes(searchLower)
              );
            }
            return true;
          })
          .filter(transaction => {
            // Type filter
            if (filters.type !== 'all') {
              return transaction.type === filters.type;
            }
            return true;
          })
          .filter(transaction => {
            // Category filter
            if (filters.category !== 'all') {
              return transaction.category === filters.category;
            }
            return true;
          })
          .sort((a, b) => {
            // Sort
            const { sortBy, sortOrder } = filters;
            let comparison = 0;
            
            if (sortBy === 'date') {
              comparison = new Date(a.date) - new Date(b.date);
            } else if (sortBy === 'amount') {
              comparison = a.amount - b.amount;
            }
            
            return sortOrder === 'asc' ? comparison : -comparison;
          });
      },

      getSpendingByCategory: () => {
        const { transactions } = get();
        const expenses = transactions.filter(t => t.type === 'expense');
        
        const categoryTotals = expenses.reduce((acc, transaction) => {
          acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount;
          return acc;
        }, {});
        
        return Object.entries(categoryTotals).map(([category, amount]) => ({
          category,
          amount
        }));
      },

      getBalanceTrend: () => {
        const { transactions } = get();
        const sortedTransactions = [...transactions].sort((a, b) => 
          new Date(a.date) - new Date(b.date)
        );
        
        let runningBalance = 0;
        return sortedTransactions.map(transaction => {
          runningBalance = transaction.type === 'income' 
            ? runningBalance + transaction.amount 
            : runningBalance - transaction.amount;
          
          return {
            date: transaction.date,
            balance: runningBalance
          };
        });
      }
    }),
    {
      name: 'finance-storage',
      partialize: (state) => ({
        transactions: state.transactions,
        userRole: state.userRole,
        darkMode: state.darkMode
      })
    }
  )
);

export { useFinanceStore, categories };
