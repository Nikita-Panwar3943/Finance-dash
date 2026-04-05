import React, { useEffect } from 'react';
import { useFinanceStore } from './store/financeStore';
import { Header } from './components/Header/Header';
import { Navigation } from './components/Navigation/Navigation';
import { SummaryCards } from './components/Dashboard/SummaryCards';
import { BalanceChart } from './components/Dashboard/BalanceChart';
import { SpendingChart } from './components/Dashboard/SpendingChart';
import { TransactionTable } from './components/Transactions/TransactionTable';
import { Insights } from './components/Insights/Insights';
import { BudgetManager } from './components/Budget/BudgetManager';
import { GoalsManager } from './components/Goals/GoalsManager';
import { Reports } from './components/Reports/Reports';
import { Toast } from './components/UI/Toast';

function App() {
  const darkMode = useFinanceStore((state) => state.darkMode);
  
  useEffect(() => {
    // Apply dark mode class to document
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Dashboard Overview */}
          <section id="dashboard">
            <h2 className="text-xl font-semibold mb-6">Dashboard Overview</h2>
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-6">
                <SummaryCards />
              </div>
              <div className="space-y-6">
                <BalanceChart />
              </div>
            </div>
            <div className="mt-6">
              <SpendingChart />
            </div>
          </section>

          {/* Budget Management */}
          <section id="budget">
            <BudgetManager />
          </section>

          {/* Financial Goals */}
          <section id="goals">
            <GoalsManager />
          </section>

          {/* Transactions Section */}
          <section id="transactions">
            <TransactionTable />
          </section>

          {/* Financial Reports */}
          <section id="reports">
            <Reports />
          </section>

          {/* Insights Section */}
          <section id="insights">
            <Insights />
          </section>
        </div>
      </main>
      
      {/* Toast notifications would be handled by a toast system */}
      <Toast 
        message="Welcome to Finance Dashboard!"
        type="info"
        isOpen={false}
        onClose={() => {}}
      />
    </div>
  );
}

export default App;
