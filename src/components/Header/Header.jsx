import React from 'react';
import { useFinanceStore } from '../../store/financeStore';
import { Button } from '../UI/Button';
import { Moon, Sun, Shield, Eye, Settings, Download } from 'lucide-react';

const Header = () => {
  const { userRole, setUserRole, darkMode, toggleDarkMode, transactions } = useFinanceStore();

  const handleRoleChange = (e) => {
    setUserRole(e.target.value);
  };

  const exportToCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Amount', 'Type'];
    const csvContent = [
      headers.join(','),
      ...transactions.map(t => [
        t.date,
        `"${t.description || ''}"`,
        `"${t.category}"`,
        t.amount,
        t.type
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <header className="bg-background border-b sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-primary">Finance Dashboard</h1>
            <div className="hidden sm:block text-sm text-muted-foreground">
              Track your income, expenses, and financial goals
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Export Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={exportToCSV}
              disabled={transactions.length === 0}
              className="hidden sm:flex"
            >
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
            
            {/* Role Switcher */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <select
                  value={userRole}
                  onChange={handleRoleChange}
                  className="appearance-none bg-background border rounded-md px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
                >
                  <option value="viewer">Viewer</option>
                  <option value="admin">Admin</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  {userRole === 'admin' ? (
                    <Shield className="h-4 w-4 text-primary" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
              </div>
              <span className="text-xs text-muted-foreground hidden sm:inline">
                {userRole === 'admin' ? 'Full Access' : 'Read Only'}
              </span>
            </div>
            
            {/* Dark Mode Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              className="p-2"
            >
              {darkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
              <span className="sr-only">Toggle dark mode</span>
            </Button>
          </div>
        </div>
        
        {/* Mobile Export Button */}
        <div className="sm:hidden mt-3">
          <Button
            variant="outline"
            size="sm"
            onClick={exportToCSV}
            disabled={transactions.length === 0}
            className="w-full"
          >
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>
    </header>
  );
};

export { Header };
