import React, { useState } from 'react';
import { Plus, Search, Mail, Phone, MoreVertical } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

const Team = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Project Manager',
      department: 'Operations',
      email: 'sarah.j@gt.com',
      phone: '+91-9876543210',
      skills: ['Leadership', 'Planning', 'Client Management'],
      avatar: 'SJ',
      color: 'bg-blue-600',
      status: 'Available'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Full Stack Developer',
      department: 'Engineering',
      email: 'mike.c@gt.com',
      phone: '+91-9876543211',
      skills: ['React', 'Node.js', 'MongoDB'],
      avatar: 'MC',
      color: 'bg-purple-600',
      status: 'Busy'
    },
    {
      id: 3,
      name: 'Priya Sharma',
      role: 'UI/UX Designer',
      department: 'Design',
      email: 'priya.s@gt.com',
      phone: '+91-9876543212',
      skills: ['Figma', 'Adobe XD', 'Prototyping'],
      avatar: 'PS',
      color: 'bg-pink-600',
      status: 'Available'
    },
    {
      id: 4,
      name: 'Rajesh Kumar',
      role: 'Backend Developer',
      department: 'Engineering',
      email: 'rajesh.k@gt.com',
      phone: '+91-9876543213',
      skills: ['Python', 'FastAPI', 'PostgreSQL'],
      avatar: 'RK',
      color: 'bg-green-600',
      status: 'On Leave'
    },
    {
      id: 5,
      name: 'Anita Desai',
      role: 'QA Engineer',
      department: 'Quality',
      email: 'anita.d@gt.com',
      phone: '+91-9876543214',
      skills: ['Testing', 'Automation', 'Selenium'],
      avatar: 'AD',
      color: 'bg-orange-600',
      status: 'Available'
    },
    {
      id: 6,
      name: 'Vikram Patel',
      role: 'DevOps Engineer',
      department: 'Operations',
      email: 'vikram.p@gt.com',
      phone: '+91-9876543215',
      skills: ['Docker', 'Kubernetes', 'AWS'],
      avatar: 'VP',
      color: 'bg-indigo-600',
      status: 'Busy'
    }
  ];

  const filteredMembers = teamMembers.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800';
      case 'Busy':
        return 'bg-red-100 text-red-800';
      case 'On Leave':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Team</h2>
          <p className="text-gray-600 text-sm mt-1">View and manage team members</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Member
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <Input
          type="text"
          placeholder="Search team members..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* View Toggle */}
      <div className="flex gap-2">
        <Button variant="outline" size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
          Grid View
        </Button>
        <Button variant="outline" size="sm">
          List View
        </Button>
      </div>

      {/* Team Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMembers.map((member) => (
          <Card key={member.id} className="hover:shadow-lg transition-shadow duration-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar className={`${member.color} h-12 w-12`}>
                    <AvatarFallback className="text-white font-semibold">
                      {member.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-gray-900">{member.name}</h3>
                    <p className="text-sm text-gray-600">{member.role}</p>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View Profile</DropdownMenuItem>
                    <DropdownMenuItem>Edit</DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">Remove</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{member.department}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{member.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{member.phone}</span>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2">Skills</p>
                <div className="flex flex-wrap gap-1">
                  {member.skills.map((skill, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <Badge className={getStatusColor(member.status)}>
                {member.status}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

const Users = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

export default Team;