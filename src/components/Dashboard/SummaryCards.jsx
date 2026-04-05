import React from 'react';
import { useFinanceStore } from '../../store/financeStore';
import { Card, CardContent, CardHeader, CardTitle } from '../UI/Card';
import { DollarSign, TrendingUp, TrendingDown, Wallet } from 'lucide-react';

const SummaryCards = () => {
  const getTotalBalance = useFinanceStore((state) => state.getTotalBalance);
  const getTotalIncome = useFinanceStore((state) => state.getTotalIncome);
  const getTotalExpenses = useFinanceStore((state) => state.getTotalExpenses);

  const totalBalance = getTotalBalance();
  const totalIncome = getTotalIncome();
  const totalExpenses = getTotalExpenses();

  const cards = [
    {
      title: 'Total Balance',
      value: totalBalance,
      icon: Wallet,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      trend: totalBalance >= 0 ? 'positive' : 'negative'
    },
    {
      title: 'Total Income',
      value: totalIncome,
      icon: TrendingUp,
      color: 'text-success',
      bgColor: 'bg-success/10',
      trend: 'positive'
    },
    {
      title: 'Total Expenses',
      value: totalExpenses,
      icon: TrendingDown,
      color: 'text-danger',
      bgColor: 'bg-danger/10',
      trend: 'negative'
    }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <Card key={index} className="hover:shadow-md transition-shadow duration-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <div className={`p-2 rounded-full ${card.bgColor}`}>
                <Icon className={`h-4 w-4 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(card.value)}
              </div>
              <div className="flex items-center mt-2">
                {card.trend === 'positive' ? (
                  <TrendingUp className="h-4 w-4 text-success mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-danger mr-1" />
                )}
                <p className={`text-xs ${
                  card.trend === 'positive' ? 'text-success' : 'text-danger'
                }`}>
                  {card.trend === 'positive' ? 'Good' : 'Review'}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export { SummaryCards };
