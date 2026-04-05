import React, { useState } from 'react';
import { useFinanceStore } from '../../store/financeStore';
import { Card, CardContent, CardHeader, CardTitle } from '../UI/Card';
import { Button } from '../UI/Button';
import { Progress } from '../UI/Progress';
import { Plus, Target, TrendingUp, AlertTriangle } from 'lucide-react';

const BudgetManager = () => {
  const { transactions, userRole } = useFinanceStore();
  const [budgets, setBudgets] = useState([
    { category: 'Food & Dining', budget: 500, spent: 0 },
    { category: 'Shopping', budget: 300, spent: 0 },
    { category: 'Transportation', budget: 200, spent: 0 },
    { category: 'Entertainment', budget: 150, spent: 0 },
    { category: 'Bills & Utilities', budget: 800, spent: 0 },
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newBudget, setNewBudget] = useState({ category: '', budget: 0 });

  // Calculate spent amounts for each category
  React.useEffect(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const categorySpending = expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {});

    setBudgets(prevBudgets => 
      prevBudgets.map(budget => ({
        ...budget,
        spent: categorySpending[budget.category] || 0
      }))
    );
  }, [transactions]);

  const addBudget = () => {
    if (newBudget.category && newBudget.budget > 0) {
      setBudgets([...budgets, { ...newBudget, spent: 0 }]);
      setNewBudget({ category: '', budget: 0 });
      setIsAddModalOpen(false);
    }
  };

  const deleteBudget = (index) => {
    if (userRole === 'admin') {
      setBudgets(budgets.filter((_, i) => i !== index));
    }
  };

  const updateBudget = (index, newBudgetAmount) => {
    if (userRole === 'admin') {
      setBudgets(budgets.map((budget, i) => 
        i === index ? { ...budget, budget: newBudgetAmount } : budget
      ));
    }
  };

  const getBudgetStatus = (budget, spent) => {
    const percentage = (spent / budget) * 100;
    if (percentage >= 100) return { status: 'overrun', color: 'text-danger' };
    if (percentage >= 80) return { status: 'warning', color: 'text-warning' };
    return { status: 'good', color: 'text-success' };
  };

  const totalBudget = budgets.reduce((sum, b) => sum + b.budget, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const totalRemaining = totalBudget - totalSpent;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Budget Management</CardTitle>
          {userRole === 'admin' && (
            <Button onClick={() => setIsAddModalOpen(true)} size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Budget
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-3 mb-6">
          <Card className="bg-primary/10 border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Budget</p>
                  <p className="text-xl font-bold text-primary">
                    ${totalBudget.toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-success/10 border-success/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-success" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Spent</p>
                  <p className="text-xl font-bold text-success">
                    ${totalSpent.toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className={`${totalRemaining >= 0 ? 'bg-success/10 border-success/20' : 'bg-danger/10 border-danger/20'}`}>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                {totalRemaining >= 0 ? (
                  <Target className="h-5 w-5 text-success" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-danger" />
                )}
                <div>
                  <p className="text-sm text-muted-foreground">Remaining</p>
                  <p className={`text-xl font-bold ${totalRemaining >= 0 ? 'text-success' : 'text-danger'}`}>
                    ${Math.abs(totalRemaining).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Budget List */}
        <div className="space-y-4">
          {budgets.map((budget, index) => {
            const percentage = (budget.spent / budget.budget) * 100;
            const status = getBudgetStatus(budget.budget, budget.spent);
            
            return (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <h3 className="font-medium">{budget.category}</h3>
                      <span className={`text-sm px-2 py-1 rounded-full ${
                        status.status === 'overrun' ? 'bg-danger/10 text-danger' :
                        status.status === 'warning' ? 'bg-warning/10 text-warning' :
                        'bg-success/10 text-success'
                      }`}>
                        {status.status === 'overrun' ? 'Over Budget' :
                         status.status === 'warning' ? 'Warning' : 'On Track'}
                      </span>
                    </div>
                    {userRole === 'admin' && (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={budget.budget}
                          onChange={(e) => updateBudget(index, Number(e.target.value))}
                          className="w-24 px-2 py-1 border rounded text-sm"
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteBudget(index)}
                          className="text-danger hover:bg-danger/10"
                        >
                          Delete
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Spent: ${budget.spent.toLocaleString()}</span>
                      <span>Budget: ${budget.budget.toLocaleString()}</span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{percentage.toFixed(1)}% used</span>
                      <span>${(budget.budget - budget.spent).toLocaleString()} left</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Add Budget Modal */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsAddModalOpen(false)} />
            <div className="relative bg-background rounded-lg shadow-lg border max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto animate-slide-up">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-lg font-semibold">Add Budget Category</h2>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100"
                >
                  ×
                </button>
              </div>
              
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <input
                    type="text"
                    value={newBudget.category}
                    onChange={(e) => setNewBudget({ ...newBudget, category: e.target.value })}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Enter category name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Budget Amount</label>
                  <input
                    type="number"
                    value={newBudget.budget}
                    onChange={(e) => setNewBudget({ ...newBudget, budget: Number(e.target.value) })}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Enter budget amount"
                    min="0"
                    step="0.01"
                  />
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button onClick={addBudget} className="flex-1">
                    Add Budget
                  </Button>
                  <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export { BudgetManager };
