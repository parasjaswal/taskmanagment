// Mock data for GT Ops Manager

export const mockTasks = [
  {
    id: '1',
    companyName: 'TechCorp Solutions',
    domainName: 'techcorp.com',
    hostingNeeded: 'Yes',
    businessMail: 'info@techcorp.com',
    predefinedPages: ['Home', 'About Us', 'Services', 'Contact'],
    websiteStructure: 'Dynamic',
    popup: 'Yes',
    projectDetails: 'E-commerce website with product catalog and payment integration',
    whatsappNumber: '+91-9876543210',
    extraNumbers: ['+91-9876543211'],
    socialMedia: ['Facebook', 'Instagram', 'LinkedIn'],
    paymentGateway: 'Razorpay',
    address: '123 Tech Street, Mumbai, Maharashtra 400001',
    bankDetails: 'HDFC Bank, Account: 123456789, IFSC: HDFC0001234',
    websiteEmail: 'contact@techcorp.com',
    websiteName: 'TechCorp Solutions',
    websitePhone: '+91-9876543210',
    websiteDate: '2025-01-15',
    serverDetails: 'AWS EC2, 4GB RAM, 50GB Storage',
    status: 'In Progress',
    createdAt: '2025-01-10T10:30:00Z'
  },
  {
    id: '2',
    companyName: 'Fashion Hub',
    domainName: 'fashionhub.in',
    hostingNeeded: 'No',
    businessMail: 'hello@fashionhub.in',
    predefinedPages: ['Home', 'Shop', 'About', 'Blog', 'Contact'],
    websiteStructure: 'Static',
    popup: 'No',
    projectDetails: 'Fashion retail website with blog section',
    whatsappNumber: '+91-9988776655',
    extraNumbers: [],
    socialMedia: ['Instagram', 'Pinterest'],
    paymentGateway: 'Stripe',
    address: '45 Fashion Avenue, Delhi 110001',
    bankDetails: 'ICICI Bank, Account: 987654321, IFSC: ICIC0001234',
    websiteEmail: 'support@fashionhub.in',
    websiteName: 'Fashion Hub India',
    websitePhone: '+91-9988776655',
    websiteDate: '2025-02-01',
    serverDetails: 'Shared Hosting',
    status: 'Completed',
    createdAt: '2025-01-05T14:20:00Z'
  },
  {
    id: '3',
    companyName: 'Digital Marketing Pro',
    domainName: 'dmpro.com',
    hostingNeeded: 'Yes',
    businessMail: 'admin@dmpro.com',
    predefinedPages: ['Home', 'Services', 'Portfolio', 'Testimonials', 'Contact'],
    websiteStructure: 'Dynamic',
    popup: 'Yes',
    projectDetails: 'Marketing agency website with portfolio showcase',
    whatsappNumber: '+91-8877665544',
    extraNumbers: ['+91-8877665545', '+91-8877665546'],
    socialMedia: ['Facebook', 'LinkedIn', 'Twitter', 'YouTube'],
    paymentGateway: 'PayPal',
    address: '78 Digital Park, Bangalore 560001',
    bankDetails: 'SBI Bank, Account: 456789123, IFSC: SBIN0001234',
    websiteEmail: 'info@dmpro.com',
    websiteName: 'Digital Marketing Pro',
    websitePhone: '+91-8877665544',
    websiteDate: '2025-01-20',
    serverDetails: 'VPS - 8GB RAM, 100GB SSD',
    status: 'Pending Review',
    createdAt: '2025-01-12T09:15:00Z'
  }
];

export const predefinedPageOptions = [
  'Home',
  'About Us',
  'Services',
  'Products',
  'Portfolio',
  'Blog',
  'Testimonials',
  'Team',
  'Careers',
  'FAQ',
  'Contact',
  'Gallery',
  'Pricing'
];

export const socialMediaOptions = [
  'Facebook',
  'Instagram',
  'Twitter',
  'LinkedIn',
  'YouTube',
  'Pinterest',
  'WhatsApp',
  'Telegram'
];

export const paymentGatewayOptions = [
  'Razorpay',
  'Stripe',
  'PayPal',
  'Paytm',
  'PhonePe',
  'CCAvenue',
  'Instamojo',
  'PayU'
];

export const getStats = () => {
  return {
    totalTasks: mockTasks.length,
    inProgress: mockTasks.filter(t => t.status === 'In Progress').length,
    completed: mockTasks.filter(t => t.status === 'Completed').length,
    pendingReview: mockTasks.filter(t => t.status === 'Pending Review').length
  };
};