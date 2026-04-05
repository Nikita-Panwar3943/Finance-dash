import React, { useState } from 'react';
import { useFinanceStore } from '../../store/financeStore';
import { Card, CardContent, CardHeader, CardTitle } from '../UI/Card';
import { Button } from '../UI/Button';
import { Progress } from '../UI/Progress';
import { Plus, Target, Calendar, DollarSign, CheckCircle } from 'lucide-react';

const GoalsManager = () => {
  const { userRole } = useFinanceStore();
  const [goals, setGoals] = useState([
    {
      id: 1,
      title: 'Emergency Fund',
      target: 10000,
      current: 3500,
      deadline: '2024-06-30',
      category: 'Savings'
    },
    {
      id: 2,
      title: 'New Laptop',
      target: 1500,
      current: 800,
      deadline: '2024-04-30',
      category: 'Technology'
    },
    {
      id: 3,
      title: 'Vacation Fund',
      target: 3000,
      current: 1200,
      deadline: '2024-08-15',
      category: 'Travel'
    }
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: '',
    target: 0,
    deadline: '',
    category: 'Savings'
  });

  const addGoal = () => {
    if (newGoal.title && newGoal.target > 0 && newGoal.deadline) {
      const goal = {
        id: Date.now(),
        ...newGoal,
        current: 0
      };
      setGoals([...goals, goal]);
      setNewGoal({ title: '', target: 0, deadline: '', category: 'Savings' });
      setIsAddModalOpen(false);
    }
  };

  const updateGoalProgress = (goalId, amount) => {
    if (userRole === 'admin') {
      setGoals(goals.map(goal => 
        goal.id === goalId 
          ? { ...goal, current: Math.min(goal.current + amount, goal.target) }
          : goal
      ));
    }
  };

  const deleteGoal = (goalId) => {
    if (userRole === 'admin') {
      setGoals(goals.filter(goal => goal.id !== goalId));
    }
  };

  const getDaysRemaining = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const timeDiff = deadlineDate - today;
    return Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
  };

  const getGoalStatus = (current, target, deadline) => {
    const percentage = (current / target) * 100;
    const daysRemaining = getDaysRemaining(deadline);
    
    if (percentage >= 100) return { status: 'completed', color: 'text-success', icon: CheckCircle };
    if (daysRemaining < 0) return { status: 'overdue', color: 'text-danger', icon: Calendar };
    if (daysRemaining < 30) return { status: 'urgent', color: 'text-warning', icon: Calendar };
    return { status: 'active', color: 'text-primary', icon: Target };
  };

  const totalTarget = goals.reduce((sum, goal) => sum + goal.target, 0);
  const totalCurrent = goals.reduce((sum, goal) => sum + goal.current, 0);
  const overallProgress = (totalCurrent / totalTarget) * 100;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Financial Goals</CardTitle>
          {userRole === 'admin' && (
            <Button onClick={() => setIsAddModalOpen(true)} size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Goal
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {/* Overall Progress */}
        <Card className="bg-primary/10 border-primary/20 mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overall Progress</p>
                <p className="text-2xl font-bold text-primary">
                  ${totalCurrent.toLocaleString()} / ${totalTarget.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">
                  {overallProgress.toFixed(1)}% complete
                </p>
              </div>
              <div className="text-right">
                <Progress value={overallProgress} className="w-32 h-3" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Goals Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {goals.map((goal) => {
            const percentage = (goal.current / goal.target) * 100;
            const status = getGoalStatus(goal.current, goal.target, goal.deadline);
            const StatusIcon = status.icon;
            const daysRemaining = getDaysRemaining(goal.deadline);
            
            return (
              <Card key={goal.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-medium text-sm">{goal.title}</h3>
                    <div className="flex items-center gap-1">
                      <StatusIcon className={`h-4 w-4 ${status.color}`} />
                      <span className={`text-xs ${status.color}`}>
                        {status.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span className={status.color}>
                        ${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}
                      </span>
                    </div>
                    
                    <Progress value={percentage} className="h-2" />
                    
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{percentage.toFixed(1)}% complete</span>
                      <span>${(goal.target - goal.current).toLocaleString()} to go</span>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {daysRemaining >= 0 ? `${daysRemaining} days left` : `${Math.abs(daysRemaining)} days overdue`}
                      </span>
                      <span className="text-muted-foreground">
                        Due: {new Date(goal.deadline).toLocaleDateString()}
                      </span>
                    </div>
                    
                    {userRole === 'admin' && (
                      <div className="flex gap-2 mt-3">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateGoalProgress(goal.id, 100)}
                          disabled={goal.current >= goal.target}
                        >
                          +$100
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateGoalProgress(goal.id, 500)}
                          disabled={goal.current >= goal.target}
                        >
                          +$500
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => deleteGoal(goal.id)}
                          className="text-danger hover:bg-danger/10"
                        >
                          Delete
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Add Goal Modal */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsAddModalOpen(false)} />
            <div className="relative bg-background rounded-lg shadow-lg border max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto animate-slide-up">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-lg font-semibold">Add Financial Goal</h2>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100"
                >
                  ×
                </button>
              </div>
              
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Goal Title</label>
                  <input
                    type="text"
                    value={newGoal.title}
                    onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Enter goal title"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Target Amount</label>
                  <input
                    type="number"
                    value={newGoal.target}
                    onChange={(e) => setNewGoal({ ...newGoal, target: Number(e.target.value) })}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Enter target amount"
                    min="0"
                    step="0.01"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Deadline</label>
                  <input
                    type="date"
                    value={newGoal.deadline}
                    onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select
                    value={newGoal.category}
                    onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value })}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="Savings">Savings</option>
                    <option value="Investment">Investment</option>
                    <option value="Technology">Technology</option>
                    <option value="Travel">Travel</option>
                    <option value="Education">Education</option>
                    <option value="Home">Home</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button onClick={addGoal} className="flex-1">
                    Add Goal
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

export { GoalsManager };
