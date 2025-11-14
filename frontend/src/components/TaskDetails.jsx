import React from 'react';
import { X } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

const TaskDetails = ({ task, onClose }) => {
  const DetailRow = ({ label, value }) => (
    <div className="py-2">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-sm font-medium text-gray-900 mt-1">{value || 'N/A'}</p>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="border-b sticky top-0 bg-white z-10">
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl">Task Details</CardTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Basic Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailRow label="Company Name" value={task.companyName} />
              <DetailRow label="Domain Name" value={task.domainName} />
              <DetailRow label="Hosting Needed" value={task.hostingNeeded} />
              <DetailRow label="Business Mail" value={task.businessMail} />
              <div className="py-2 md:col-span-2">
                <p className="text-sm text-gray-500">Status</p>
                <Badge className="mt-1">{task.status}</Badge>
              </div>
            </div>
          </div>

          <Separator />

          {/* Website Configuration */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Website Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailRow label="Website Structure" value={task.websiteStructure} />
              <DetailRow label="Popup Required" value={task.popup} />
              <div className="py-2 md:col-span-2">
                <p className="text-sm text-gray-500 mb-2">Pre-defined Pages</p>
                <div className="flex flex-wrap gap-2">
                  {task.predefinedPages.map((page) => (
                    <Badge key={page} variant="outline">{page}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Project Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Details</h3>
            <p className="text-sm text-gray-700 whitespace-pre-wrap">{task.projectDetails || 'N/A'}</p>
          </div>

          <Separator />

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
            <div className="space-y-4">
              <DetailRow label="WhatsApp Number" value={task.whatsappNumber} />
              {task.extraNumbers && task.extraNumbers.length > 0 && (
                <div className="py-2">
                  <p className="text-sm text-gray-500 mb-2">Extra Numbers</p>
                  <ul className="list-disc list-inside space-y-1">
                    {task.extraNumbers.map((number, index) => (
                      <li key={index} className="text-sm text-gray-700">{number}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Social Media & Payment */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Media & Payment</h3>
            <div className="space-y-4">
              <div className="py-2">
                <p className="text-sm text-gray-500 mb-2">Social Media Platforms</p>
                <div className="flex flex-wrap gap-2">
                  {task.socialMedia.map((platform) => (
                    <Badge key={platform} variant="outline">{platform}</Badge>
                  ))}
                </div>
              </div>
              <DetailRow label="Payment Gateway" value={task.paymentGateway} />
            </div>
          </div>

          <Separator />

          {/* Business Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Details</h3>
            <div className="space-y-4">
              <div className="py-2">
                <p className="text-sm text-gray-500">Address</p>
                <p className="text-sm text-gray-700 mt-1 whitespace-pre-wrap">{task.address || 'N/A'}</p>
              </div>
              <div className="py-2">
                <p className="text-sm text-gray-500">Bank Details</p>
                <p className="text-sm text-gray-700 mt-1 whitespace-pre-wrap">{task.bankDetails || 'N/A'}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Website Display Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Website Display Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DetailRow label="Website Email" value={task.websiteEmail} />
              <DetailRow label="Website Name" value={task.websiteName} />
              <DetailRow label="Website Phone" value={task.websitePhone} />
              <DetailRow label="Launch Date" value={task.websiteDate} />
            </div>
          </div>

          <Separator />

          {/* Server Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Server Details</h3>
            <p className="text-sm text-gray-700 whitespace-pre-wrap">{task.serverDetails || 'N/A'}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TaskDetails;