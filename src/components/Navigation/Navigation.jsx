import React, { useState } from 'react';
import { useFinanceStore } from '../../store/financeStore';
import { Button } from '../UI/Button';
import { 
  LayoutDashboard, 
  Wallet, 
  Target, 
  TrendingUp, 
  FileText, 
  Lightbulb 
} from 'lucide-react';

const Navigation = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const { userRole } = useFinanceStore();

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'budget', label: 'Budget', icon: Wallet },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'transactions', label: 'Transactions', icon: FileText },
    { id: 'reports', label: 'Reports', icon: TrendingUp },
    { id: 'insights', label: 'Insights', icon: Lightbulb },
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="bg-card border-b sticky top-16 z-30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-1 overflow-x-auto">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => scrollToSection(item.id)}
                  className="flex items-center gap-2 whitespace-nowrap"
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Button>
              );
            })}
          </div>
          
          <div className="text-sm text-muted-foreground">
            {userRole === 'admin' ? 'Admin Mode' : 'Viewer Mode'}
          </div>
        </div>
      </div>
    </nav>
  );
};

export { Navigation };
