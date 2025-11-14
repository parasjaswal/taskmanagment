import React from 'react';
import { LayoutDashboard, ListTodo, Calendar, Users, FileText } from 'lucide-react';
import { cn } from '../lib/utils';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'tasks', label: 'Tasks', icon: ListTodo },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'reports', label: 'Reports', icon: FileText }
  ];

  return (
    <div className="w-64 bg-[#1a1d24] h-screen flex flex-col">
      {/* Logo Section */}
      <div className="p-6">
        <div className="flex items-center gap-3">
          <img 
            src="https://customer-assets.emergentagent.com/job_cd23f50e-56c5-4d43-9196-8c4776954dda/artifacts/zl9xpmjb_image.png" 
            alt="GT Logo" 
            className="w-10 h-10 object-contain rounded-full"
          />
          <div>
            <h1 className="text-base font-bold text-white">GT</h1>
            <p className="text-xs text-gray-400">Ops Manager</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-3">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-sm",
                    activeTab === item.id
                      ? "bg-[#2d3139] text-white"
                      : "text-gray-400 hover:bg-[#23262e] hover:text-gray-200"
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
      <div className="p-4">
        <p className="text-xs text-gray-500 text-center">
          Gashwa Technologies
        </p>
        <p className="text-xs text-gray-600 text-center mt-1">
          Your Digital Partner
        </p>
      </div>
    </div>
  );
};

export default Sidebar;