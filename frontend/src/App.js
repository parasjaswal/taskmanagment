import React, { useState, useEffect } from 'react';
import './App.css';
import { Toaster } from './components/ui/sonner';
import Sidebar from './components/Sidebar';
import Overview from './components/Overview';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import Team from './components/Team';
import Schedule from './components/Schedule';
import Reports from './components/Reports';
import { Button } from './components/ui/button';
import { Plus, Search, Bell, User } from 'lucide-react';
import { mockTasks } from './mock';
import { useToast } from './hooks/use-toast';

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [tasks, setTasks] = useState([]);
  const { toast } = useToast();

  useEffect(() => {
    // Load mock tasks on mount
    setTasks(mockTasks);
  }, []);

  const handleCreateTask = (taskData) => {
    setTasks([taskData, ...tasks]);
    setShowTaskForm(false);
  };

  const handleEditTask = (task) => {
    toast({
      title: "Edit Feature",
      description: "Edit functionality will be implemented soon.",
    });
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
    toast({
      title: "Task Deleted",
      description: "The task has been removed successfully.",
    });
  };

  return (
    <div className=\"flex h-screen bg-[#f5f6fa]\">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className=\"flex-1 overflow-auto\">
        {/* Header */}
        <header className=\"bg-white border-b border-gray-200 px-8 py-4 sticky top-0 z-10 shadow-sm\">
          <div className=\"flex items-center justify-between\">
            <div className=\"flex items-center gap-4 flex-1\">
              <h1 className=\"text-xl font-bold text-gray-900\">Gashwa Technologies</h1>
              <div className=\"relative flex-1 max-w-md\">
                <Search className=\"absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4\" />
                <input
                  type=\"text\"
                  placeholder=\"Search tasks, employees...\"
                  className=\"w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500\"
                />
              </div>
            </div>
            <div className=\"flex items-center gap-3\">
              {activeTab === 'tasks' && (
                <Button 
                  onClick={() => setShowTaskForm(true)}
                  className=\"bg-blue-600 hover:bg-blue-700\"
                  size=\"sm\"
                >
                  <Plus className=\"w-4 h-4 mr-1\" />
                  New Task
                </Button>
              )}
              <button className=\"p-2 hover:bg-gray-100 rounded-lg transition-colors\">
                <Bell className=\"w-5 h-5 text-gray-600\" />
              </button>
              <button className=\"p-2 hover:bg-gray-100 rounded-lg transition-colors\">
                <User className=\"w-5 h-5 text-gray-600\" />
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className=\"p-8\">
          {activeTab === 'overview' && <Overview />}
          {activeTab === 'tasks' && (
            <TaskList 
              tasks={tasks} 
              onEdit={handleEditTask} 
              onDelete={handleDeleteTask} 
            />
          )}
          {activeTab === 'schedule' && <Schedule />}
          {activeTab === 'team' && <Team />}
          {activeTab === 'reports' && <Reports />}
        </main>
      </div>

      {/* Task Form Modal */}
      {showTaskForm && (
        <TaskForm 
          onClose={() => setShowTaskForm(false)} 
          onSubmit={handleCreateTask} 
        />
      )}

      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}

export default App;