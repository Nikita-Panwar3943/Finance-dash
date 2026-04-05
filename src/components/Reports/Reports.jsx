import React, { useState } from 'react';
import { useFinanceStore } from '../../store/financeStore';
import { Card, CardContent, CardHeader, CardTitle } from '../UI/Card';
import { Button } from '../UI/Button';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import { Download, Calendar, TrendingUp, DollarSign } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachMonthOfInterval } from 'date-fns';

const Reports = () => {
  const transactions = useFinanceStore((state) => state.transactions);
  const [reportType, setReportType] = useState('monthly');
  const [dateRange, setDateRange] = useState('6months');

  const getMonthlyData = () => {
    const monthsToSubtract = dateRange === '3months' ? 3 : dateRange === '6months' ? 6 : 12;
    const months = eachMonthOfInterval({
      start: startOfMonth(new Date(new Date().setMonth(new Date().getMonth() - monthsToSubtract))),
      end: endOfMonth(new Date())
    });

    return months.map(month => {
      const monthTransactions = transactions.filter(t => {
        const transactionDate = new Date(t.date);
        return transactionDate.getMonth() === month.getMonth() && 
               transactionDate.getFullYear() === month.getFullYear();
      });

      const income = monthTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      
      const expenses = monthTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      return {
        month: format(month, 'MMM yyyy'),
        income,
        expenses,
        net: income - expenses
      };
    });
  };

  const getCategoryComparison = () => {
    const currentMonth = new Date();
    const previousMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1);
    
    const currentMonthTransactions = transactions.filter(t => {
      const date = new Date(t.date);
      return date.getMonth() === currentMonth.getMonth() && 
             date.getFullYear() === currentMonth.getFullYear();
    });

    const previousMonthTransactions = transactions.filter(t => {
      const date = new Date(t.date);
      return date.getMonth() === previousMonth.getMonth() && 
             date.getFullYear() === previousMonth.getFullYear();
    });

    const currentMonthSpending = currentMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {});

    const previousMonthSpending = previousMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {});

    const categories = [...new Set([
      ...Object.keys(currentMonthSpending),
      ...Object.keys(previousMonthSpending)
    ])];

    return categories.map(category => ({
      category,
      current: currentMonthSpending[category] || 0,
      previous: previousMonthSpending[category] || 0,
      change: currentMonthSpending[category] - (previousMonthSpending[category] || 0)
    }));
  };

  const COLORS = ['#3b82f6', '#22c55e', '#ef4444', '#f59e0b', '#8b5cf6', '#06b6d4'];

  const monthlyData = getMonthlyData();
  const categoryComparison = getCategoryComparison();

  const exportReport = () => {
    const data = reportType === 'monthly' ? monthlyData : categoryComparison;
    const csv = [
      reportType === 'monthly' 
        ? ['Month', 'Income', 'Expenses', 'Net']
        : ['Category', 'Current Month', 'Previous Month', 'Change'],
      ...data.map(row => 
        reportType === 'monthly'
          ? [row.month, row.income, row.expenses, row.net]
          : [row.category, row.current, row.previous, row.change]
      )
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `financial-report-${reportType}-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Financial Reports</CardTitle>
          <div className="flex items-center gap-2">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 border rounded-md text-sm"
            >
              <option value="3months">Last 3 Months</option>
              <option value="6months">Last 6 Months</option>
              <option value="12months">Last 12 Months</option>
            </select>
            <Button onClick={exportReport} size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Report Type Selector */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={reportType === 'monthly' ? 'default' : 'outline'}
            onClick={() => setReportType('monthly')}
          >
            <TrendingUp className="h-4 w-4 mr-2" />
            Monthly Trend
          </Button>
          <Button
            variant={reportType === 'category' ? 'default' : 'outline'}
            onClick={() => setReportType('category')}
          >
            <DollarSign className="h-4 w-4 mr-2" />
            Category Comparison
          </Button>
        </div>

        {/* Monthly Trend Report */}
        {reportType === 'monthly' && (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="bg-success/10 border-success/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-success" />
                    <div>
                      <p className="text-sm text-muted-foreground">Total Income</p>
                      <p className="text-xl font-bold text-success">
                        ${monthlyData.reduce((sum, m) => sum + m.income, 0).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-danger/10 border-danger/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-danger" />
                    <div>
                      <p className="text-sm text-muted-foreground">Total Expenses</p>
                      <p className="text-xl font-bold text-danger">
                        ${monthlyData.reduce((sum, m) => sum + m.expenses, 0).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-primary/10 border-primary/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Average Net</p>
                      <p className="text-xl font-bold text-primary">
                        ${(monthlyData.reduce((sum, m) => sum + m.net, 0) / monthlyData.length).toFixed(0)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Income vs Expenses Trend</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip 
                        formatter={(value, name) => [
                          `$${value.toLocaleString()}`,
                          name
                        ]}
                      />
                      <Bar dataKey="income" fill="#22c55e" name="Income" />
                      <Bar dataKey="expenses" fill="#ef4444" name="Expenses" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Category Comparison Report */}
        {reportType === 'category' && (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              {categoryComparison
                .sort((a, b) => Math.abs(b.change) - Math.abs(a.change))
                .slice(0, 6)
                .map((item, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <h3 className="font-medium mb-2">{item.category}</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>This Month:</span>
                          <span className="font-medium">${item.current.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Last Month:</span>
                          <span className="font-medium">${item.previous.toLocaleString()}</span>
                        </div>
                        <div className={`flex justify-between text-sm font-medium ${
                          item.change > 0 ? 'text-danger' : 'text-success'
                        }`}>
                          <span>Change:</span>
                          <span>
                            {item.change > 0 ? '+' : ''}${item.change.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Category Spending Distribution</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryComparison.map(item => ({
                          name: item.category,
                          value: item.current
                        }))}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {categoryComparison.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export { Reports };
