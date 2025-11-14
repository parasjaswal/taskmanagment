import React from 'react';
import { LayoutDashboard, ListTodo, FileText, Settings } from 'lucide-react';
import { cn } from '../lib/utils';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'tasks', label: 'Tasks', icon: ListTodo },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <img 
            src="https://customer-assets.emergentagent.com/job_cd23f50e-56c5-4d43-9196-8c4776954dda/artifacts/zl9xpmjb_image.png" 
            alt="GT Logo" 
            className="w-12 h-12 object-contain"
          />
          <div>
            <h1 className="text-lg font-bold text-gray-900">GT</h1>
            <p className="text-xs text-gray-600">Ops Manager</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                    activeTab === item.id
                      ? "bg-blue-50 text-blue-700 font-medium"
                      : "text-gray-700 hover:bg-gray-50"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          Gashwa Technologies
        </p>
        <p className="text-xs text-gray-400 text-center mt-1">
          Your Digital Partner
        </p>
      </div>
    </div>
  );
};

export default Sidebar;