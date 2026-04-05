import React from 'react';
import { useFinanceStore } from '../../store/financeStore';
import { Card, CardContent, CardHeader, CardTitle } from '../UI/Card';
import { TrendingUp, TrendingDown, AlertTriangle, DollarSign, Target, Zap } from 'lucide-react';

const Insights = () => {
  const transactions = useFinanceStore((state) => state.transactions);
  const getSpendingByCategory = useFinanceStore((state) => state.getSpendingByCategory);
  const getTotalIncome = useFinanceStore((state) => state.getTotalIncome);
  const getTotalExpenses = useFinanceStore((state) => state.getTotalExpenses);

  const spendingByCategory = getSpendingByCategory();
  const totalIncome = getTotalIncome();
  const totalExpenses = getTotalExpenses();

  // Calculate insights
  const getInsights = () => {
    const insights = [];

    // Highest spending category
    if (spendingByCategory.length > 0) {
      const highestSpending = spendingByCategory.reduce((max, current) => 
        current.amount > max.amount ? current : max
      );
      insights.push({
        type: 'warning',
        icon: AlertTriangle,
        title: 'Highest Spending Category',
        description: `You spent the most on ${highestSpending.category} ($${highestSpending.amount.toLocaleString()})`,
        action: 'Consider reviewing your budget for this category'
      });
    }

    // Monthly comparison (simplified - comparing current month vs previous month)
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    
    const currentMonthTransactions = transactions.filter(t => {
      const transactionDate = new Date(t.date);
      return transactionDate.getMonth() === currentMonth && 
             transactionDate.getFullYear() === currentYear;
    });

    const previousMonthTransactions = transactions.filter(t => {
      const transactionDate = new Date(t.date);
      const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
      const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;
      return transactionDate.getMonth() === prevMonth && 
             transactionDate.getFullYear() === prevYear;
    });

    const currentMonthExpenses = currentMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const previousMonthExpenses = previousMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    if (previousMonthExpenses > 0 && currentMonthExpenses > 0) {
      const percentageChange = ((currentMonthExpenses - previousMonthExpenses) / previousMonthExpenses) * 100;
      
      if (percentageChange > 10) {
        insights.push({
          type: 'danger',
          icon: TrendingUp,
          title: 'Spending Increased',
          description: `Your spending increased by ${percentageChange.toFixed(1)}% compared to last month`,
          action: 'Review your recent expenses to identify areas to cut back'
        });
      } else if (percentageChange < -10) {
        insights.push({
          type: 'success',
          icon: TrendingDown,
          title: 'Great Job!',
          description: `Your spending decreased by ${Math.abs(percentageChange).toFixed(1)}% compared to last month`,
          action: 'Keep up the good work with your budget management'
        });
      }
    }

    // Savings rate
    if (totalIncome > 0) {
      const savingsRate = ((totalIncome - totalExpenses) / totalIncome) * 100;
      
      if (savingsRate < 10) {
        insights.push({
          type: 'warning',
          icon: Target,
          title: 'Low Savings Rate',
          description: `Your current savings rate is ${savingsRate.toFixed(1)}%`,
          action: 'Aim to save at least 20% of your income for financial security'
        });
      } else if (savingsRate >= 20) {
        insights.push({
          type: 'success',
          icon: Zap,
          title: 'Excellent Savings!',
          description: `Your savings rate is ${savingsRate.toFixed(1)}% - above the recommended 20%`,
          action: 'Consider investing your savings for long-term growth'
        });
      }
    }

    // Balance check
    const totalBalance = totalIncome - totalExpenses;
    if (totalBalance < 0) {
      insights.push({
        type: 'danger',
        icon: DollarSign,
        title: 'Negative Balance',
        description: `Your expenses exceed your income by $${Math.abs(totalBalance).toLocaleString()}`,
        action: 'Immediate action needed: reduce expenses or increase income'
      });
    }

    return insights;
  };

  const insights = getInsights();

  const getInsightColor = (type) => {
    switch (type) {
      case 'success':
        return 'text-success bg-success/10 border-success/20';
      case 'warning':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'danger':
        return 'text-danger bg-danger/10 border-danger/20';
      default:
        return 'text-primary bg-primary/10 border-primary/20';
    }
  };

  if (insights.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            Add more transactions to see personalized insights
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Financial Insights</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {insights.map((insight, index) => {
            const Icon = insight.icon;
            return (
              <div
                key={index}
                className={`p-4 rounded-lg border ${getInsightColor(insight.type)} animate-fade-in`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <Icon className="h-5 w-5 mt-0.5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm mb-1">{insight.title}</h4>
                    <p className="text-sm opacity-90 mb-2">{insight.description}</p>
                    {insight.action && (
                      <p className="text-xs opacity-75 italic">💡 {insight.action}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export { Insights };
