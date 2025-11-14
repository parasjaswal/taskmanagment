import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const Schedule = () => {
  const [currentDate] = useState(new Date());

  const upcomingTasks = [
    {
      id: 1,
      title: 'TechCorp Solutions Website Review',
      date: '2025-01-15',
      time: '10:00 AM',
      assignee: 'Sarah Johnson',
      status: 'scheduled',
      color: 'bg-blue-500'
    },
    {
      id: 2,
      title: 'Fashion Hub Design Presentation',
      date: '2025-01-16',
      time: '02:00 PM',
      assignee: 'Priya Sharma',
      status: 'scheduled',
      color: 'bg-purple-500'
    },
    {
      id: 3,
      title: 'Digital Marketing Pro Launch',
      date: '2025-01-20',
      time: '11:00 AM',
      assignee: 'Michael Chen',
      status: 'scheduled',
      color: 'bg-green-500'
    },
    {
      id: 4,
      title: 'Client Meeting - New Project',
      date: '2025-01-22',
      time: '03:30 PM',
      assignee: 'Rajesh Kumar',
      status: 'scheduled',
      color: 'bg-orange-500'
    }
  ];

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Schedule</h2>
        <p className="text-gray-600 text-sm mt-1">Manage your project timeline and meetings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Card */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5" />
                {monthName}
              </CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="icon">
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <CalendarIcon className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">Calendar view coming soon</p>
              <p className="text-sm text-gray-400 mt-2">Full calendar integration will be available in the next update</p>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Upcoming Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingTasks.map((task) => (
                <div key={task.id} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-start gap-2">
                    <div className={`w-1 h-12 ${task.color} rounded-full`} />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm text-gray-900 truncate">{task.title}</h4>
                      <p className="text-xs text-gray-600 mt-1">{task.assignee}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {new Date(task.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </Badge>
                        <span className="text-xs text-gray-500">{task.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Schedule;