import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { predefinedPageOptions, socialMediaOptions, paymentGatewayOptions } from '../mock';
import { useToast } from '../hooks/use-toast';

const TaskForm = ({ onClose, onSubmit }) => {
  const { toast } = useToast();
  const [extraNumbers, setExtraNumbers] = useState([]);
  const [formData, setFormData] = useState({
    companyName: '',
    domainName: '',
    hostingNeeded: '',
    businessMail: '',
    predefinedPages: [],
    websiteStructure: '',
    popup: '',
    projectDetails: '',
    whatsappNumber: '',
    socialMedia: [],
    paymentGateway: '',
    address: '',
    bankDetails: '',
    websiteEmail: '',
    websiteName: '',
    websitePhone: '',
    websiteDate: '',
    serverDetails: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePageToggle = (page) => {
    setFormData(prev => ({
      ...prev,
      predefinedPages: prev.predefinedPages.includes(page)
        ? prev.predefinedPages.filter(p => p !== page)
        : [...prev.predefinedPages, page]
    }));
  };

  const handleSocialMediaToggle = (platform) => {
    setFormData(prev => ({
      ...prev,
      socialMedia: prev.socialMedia.includes(platform)
        ? prev.socialMedia.filter(p => p !== platform)
        : [...prev.socialMedia, platform]
    }));
  };

  const addExtraNumber = () => {
    setExtraNumbers([...extraNumbers, '']);
  };

  const updateExtraNumber = (index, value) => {
    const updated = [...extraNumbers];
    updated[index] = value;
    setExtraNumbers(updated);
  };

  const removeExtraNumber = (index) => {
    setExtraNumbers(extraNumbers.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const taskData = {
      ...formData,
      extraNumbers: extraNumbers.filter(num => num.trim() !== ''),
      id: Date.now().toString(),
      status: 'In Progress',
      createdAt: new Date().toISOString()
    };
    onSubmit(taskData);
    toast({
      title: "Task Created Successfully",
      description: "Your project task has been added to the system.",
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="border-b sticky top-0 bg-white z-10">
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl">Create New Task</CardTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input
                    id="companyName"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                    placeholder="Enter company name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="domainName">Domain Name</Label>
                  <Input
                    id="domainName"
                    value={formData.domainName}
                    onChange={(e) => handleInputChange('domainName', e.target.value)}
                    placeholder="example.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hostingNeeded">Hosting Needed</Label>
                  <Select value={formData.hostingNeeded} onValueChange={(value) => handleInputChange('hostingNeeded', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Yes">Yes</SelectItem>
                      <SelectItem value="No">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessMail">Business Mail</Label>
                  <Input
                    id="businessMail"
                    type="email"
                    value={formData.businessMail}
                    onChange={(e) => handleInputChange('businessMail', e.target.value)}
                    placeholder="contact@company.com"
                  />
                </div>
              </div>
            </div>

            {/* Website Configuration */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Website Configuration</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Pre-defined Pages</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 p-4 border rounded-lg">
                    {predefinedPageOptions.map((page) => (
                      <div key={page} className="flex items-center space-x-2">
                        <Checkbox
                          id={page}
                          checked={formData.predefinedPages.includes(page)}
                          onCheckedChange={() => handlePageToggle(page)}
                        />
                        <Label htmlFor={page} className="text-sm font-normal cursor-pointer">
                          {page}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="websiteStructure">Website Structure</Label>
                    <Select value={formData.websiteStructure} onValueChange={(value) => handleInputChange('websiteStructure', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select structure" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Static">Static</SelectItem>
                        <SelectItem value="Dynamic">Dynamic</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="popup">Popup Required</Label>
                    <Select value={formData.popup} onValueChange={(value) => handleInputChange('popup', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Yes">Yes</SelectItem>
                        <SelectItem value="No">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div className="space-y-2">
              <Label htmlFor="projectDetails">Project Details</Label>
              <Textarea
                id="projectDetails"
                value={formData.projectDetails}
                onChange={(e) => handleInputChange('projectDetails', e.target.value)}
                placeholder="Describe the project requirements in detail..."
                rows={4}
              />
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
                  <Input
                    id="whatsappNumber"
                    value={formData.whatsappNumber}
                    onChange={(e) => handleInputChange('whatsappNumber', e.target.value)}
                    placeholder="+91-XXXXXXXXXX"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Extra Numbers</Label>
                    <Button type="button" variant="outline" size="sm" onClick={addExtraNumber}>
                      <Plus className="w-4 h-4 mr-1" /> Add Number
                    </Button>
                  </div>
                  {extraNumbers.map((number, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={number}
                        onChange={(e) => updateExtraNumber(index, e.target.value)}
                        placeholder="+91-XXXXXXXXXX"
                      />
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeExtraNumber(index)}>
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Social Media & Payment */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Social Media & Payment</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Social Media Platforms</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 border rounded-lg">
                    {socialMediaOptions.map((platform) => (
                      <div key={platform} className="flex items-center space-x-2">
                        <Checkbox
                          id={platform}
                          checked={formData.socialMedia.includes(platform)}
                          onCheckedChange={() => handleSocialMediaToggle(platform)}
                        />
                        <Label htmlFor={platform} className="text-sm font-normal cursor-pointer">
                          {platform}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentGateway">Payment Gateway</Label>
                  <Select value={formData.paymentGateway} onValueChange={(value) => handleInputChange('paymentGateway', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment gateway" />
                    </SelectTrigger>
                    <SelectContent>
                      {paymentGatewayOptions.map((gateway) => (
                        <SelectItem key={gateway} value={gateway}>{gateway}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Address & Bank Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Business Details</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Enter complete address"
                    rows={2}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bankDetails">Bank Details</Label>
                  <Textarea
                    id="bankDetails"
                    value={formData.bankDetails}
                    onChange={(e) => handleInputChange('bankDetails', e.target.value)}
                    placeholder="Bank name, account number, IFSC code, etc."
                    rows={2}
                  />
                </div>
              </div>
            </div>

            {/* Website Display Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Website Display Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="websiteEmail">Website Email</Label>
                  <Input
                    id="websiteEmail"
                    type="email"
                    value={formData.websiteEmail}
                    onChange={(e) => handleInputChange('websiteEmail', e.target.value)}
                    placeholder="display@website.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="websiteName">Website Name</Label>
                  <Input
                    id="websiteName"
                    value={formData.websiteName}
                    onChange={(e) => handleInputChange('websiteName', e.target.value)}
                    placeholder="Display name on website"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="websitePhone">Website Phone</Label>
                  <Input
                    id="websitePhone"
                    value={formData.websitePhone}
                    onChange={(e) => handleInputChange('websitePhone', e.target.value)}
                    placeholder="Phone number for website"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="websiteDate">Launch Date</Label>
                  <Input
                    id="websiteDate"
                    type="date"
                    value={formData.websiteDate}
                    onChange={(e) => handleInputChange('websiteDate', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Server Details */}
            <div className="space-y-2">
              <Label htmlFor="serverDetails">Server Details</Label>
              <Textarea
                id="serverDetails"
                value={formData.serverDetails}
                onChange={(e) => handleInputChange('serverDetails', e.target.value)}
                placeholder="Server specifications, hosting provider, etc."
                rows={2}
              />
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                Create Task
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default TaskForm;