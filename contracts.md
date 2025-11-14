# GT Ops Manager - Implementation Contracts

## Database Schema (MySQL)

### Tasks Table
```sql
- id (VARCHAR PRIMARY KEY)
- company_name (VARCHAR)
- domain_name (VARCHAR)
- hosting_needed (VARCHAR)
- business_mail (VARCHAR)
- predefined_pages (JSON)
- website_structure (VARCHAR)
- popup (VARCHAR)
- project_details (TEXT)
- whatsapp_number (VARCHAR)
- extra_numbers (JSON)
- social_media (JSON)
- payment_gateway (VARCHAR)
- address (TEXT)
- bank_details (TEXT)
- website_email (VARCHAR)
- website_name (VARCHAR)
- website_phone (VARCHAR)
- website_date (DATE)
- server_details (TEXT)
- status (VARCHAR)
- created_at (DATETIME)
- updated_at (DATETIME)
```

### Team Members Table
```sql
- id (VARCHAR PRIMARY KEY)
- name (VARCHAR)
- role (VARCHAR)
- department (VARCHAR)
- email (VARCHAR UNIQUE)
- phone (VARCHAR)
- skills (JSON)
- avatar (VARCHAR)
- color (VARCHAR)
- status (VARCHAR)
- created_at (DATETIME)
- updated_at (DATETIME)
```

## API Endpoints

### Tasks
- POST /api/tasks - Create new task
- GET /api/tasks - Get all tasks
- GET /api/tasks/{id} - Get single task
- PUT /api/tasks/{id} - Update task
- DELETE /api/tasks/{id} - Delete task

### Team
- POST /api/team - Add team member
- GET /api/team - Get all team members
- GET /api/team/{id} - Get single member
- PUT /api/team/{id} - Update member
- DELETE /api/team/{id} - Delete member

### Reports
- GET /api/reports/weekly - Generate weekly report
- GET /api/reports/monthly - Generate monthly report
- GET /api/reports/export/csv - Export as CSV
- GET /api/reports/export/pdf - Export as PDF

## Frontend Changes Needed

1. **Remove mock.js** - Replace with actual API calls
2. **Fix Team Add Member** - Connect to backend API
3. **Reports Page** - Add weekly/monthly report generation with export
4. **Error Handling** - Add proper error messages
5. **Loading States** - Add spinners while fetching data

## Backend Implementation Steps

1. Install MySQL dependencies (mysql-connector-python)
2. Create database models
3. Create API routes
4. Add CRUD operations
5. Integrate with frontend
6. Test all functionalities
