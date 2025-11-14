import React, { useState, useEffect } from 'react';
import './App.css';
import { Toaster } from './components/ui/sonner';
import Sidebar from './components/Sidebar';
import Overview from './components/Overview';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import Reports from './components/Reports';
import Settings from './components/Settings';
import { Button } from './components/ui/button';
import { Plus } from 'lucide-react';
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
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Gashwa Technologies</h1>
              <p className="text-sm text-gray-600">Project Operations Manager</p>
            </div>
            {activeTab === 'tasks' && (
              <Button 
                onClick={() => setShowTaskForm(true)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Task
              </Button>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="p-8">
          {activeTab === 'overview' && <Overview />}
          {activeTab === 'tasks' && (
            <TaskList 
              tasks={tasks} 
              onEdit={handleEditTask} 
              onDelete={handleDeleteTask} 
            />
          )}
          {activeTab === 'reports' && <Reports />}
          {activeTab === 'settings' && <Settings />}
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