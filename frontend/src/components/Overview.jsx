import React from 'react';
import { ListTodo, Clock, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { getStats, mockTasks } from '../mock';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const Overview = () => {
  const stats = getStats();

  const statCards = [
    {
      title: 'Open Tasks',
      value: stats.totalTasks,
      change: '+2%',
      changePositive: true,
      subtitle: 'from last week',
      icon: ListTodo,
      iconBg: 'bg-blue-500'
    },
    {
      title: 'Fill Rate',
      value: '92%',
      change: '+3%',
      changePositive: true,
      subtitle: 'from last week',
      icon: Clock,
      iconBg: 'bg-green-500'
    },
    {
      title: 'Utilization',
      value: '76%',
      change: '-2%',
      changePositive: false,
      subtitle: 'from last week',
      icon: CheckCircle2,
      iconBg: 'bg-orange-500'
    },
    {
      title: 'Conflicts',
      value: stats.pendingReview,
      change: '+4',
      changePositive: false,
      subtitle: 'from last week',
      icon: AlertCircle,
      iconBg: 'bg-red-500'
    }
  ];

  const recentTasks = mockTasks.slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Overview</h2>
        <p className="text-gray-600 text-sm mt-1">Monitor performance and act on AI recommendations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="hover:shadow-md transition-shadow duration-200">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
                      <span className={cn(
                        "text-xs font-medium",
                        stat.changePositive ? "text-green-600" : "text-red-600"
                      )}>
                        {stat.change}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{stat.subtitle}</p>
                  </div>
                  <div className={cn("p-2.5 rounded-lg", stat.iconBg)}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* AI Recommendations Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <CardTitle className="text-lg">AI Recommendations</CardTitle>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Apply All
            </Button>
          </div>
          <p className="text-sm text-gray-600 mt-1">
            Suggested assignments and schedule optimizations based on availability, skills, and constraints.
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentTasks.map((task, index) => (
              <div key={task.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <h4 className="font-medium text-gray-900">
                      Assign {task.companyName} to {['Sarah Johnson', 'Mike Chen', 'Alex Kumar'][index]}
                    </h4>
                  </div>
                  <p className="text-sm text-gray-600">
                    {task.websiteStructure} website • {task.predefinedPages.length} pages • {task.paymentGateway}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline" className="text-xs">
                      {['Schedule', 'Assignment', 'Distribution'][index % 3]}
                    </Badge>
                    <span className="text-xs text-gray-500">
                      {[82, 78, 88][index]}% confidence
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Apply
                  </Button>
                  <Button size="sm" variant="ghost">
                    ✕
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const cn = (...classes) => classes.filter(Boolean).join(' ');

export default Overview;