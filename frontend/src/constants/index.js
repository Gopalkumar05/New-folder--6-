// constants/index.js
export const COLORS = {
  primary: '#3B82F6',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  purple: '#8B5CF6',
  pink: '#EC4899',
  teal: '#14B8A6',
  gray: '#6B7280',
};

export const ATTENDANCE_TYPES = {
  BIOMETRIC: 'Biometric Device',
  MOBILE: 'Mobile App',
  MANUAL: 'Manual',
};

export const LEAVE_TYPES = {
  CL: 'Casual Leave',
  ML: 'Medical Leave',
  PL: 'Privilege Leave',
  LWP: 'Leave Without Pay',
};

export const LEAVE_STATUS = {
  PENDING: 'Pending',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
};

export const EMPLOYEE_STATUS = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
};

export const DEPARTMENTS = [
  'IT', 'HR', 'Finance', 'Marketing', 'Operations', 
  'Sales', 'R&D', 'Admin', 'Legal', 'Support',
  'Purchase', 'Quality', 'Logistics', 'Planning'
];

export const DESIGNATIONS = {
  IT: ['Software Engineer', 'Senior Developer', 'Tech Lead', 'Solution Architect', 'Engineering Manager', 'DevOps Engineer', 'QA Engineer'],
  HR: ['HR Executive', 'HR Manager', 'Recruiter', 'Training Specialist', 'HR Generalist', 'HR Business Partner'],
  Finance: ['Accountant', 'Finance Manager', 'Financial Analyst', 'Controller', 'Tax Specialist', 'Auditor'],
  Marketing: ['Marketing Executive', 'Brand Manager', 'SEO Specialist', 'Content Writer', 'Social Media Manager', 'Digital Marketing Lead'],
  Operations: ['Operations Executive', 'Operations Manager', 'Coordinator', 'Process Manager', 'Supply Chain Specialist'],
  Sales: ['Sales Executive', 'Account Manager', 'BDM', 'Sales Director', 'Regional Sales Manager'],
  'R&D': ['Researcher', 'Scientist', 'Innovation Lead', 'Product Developer', 'Research Associate'],
  Admin: ['Admin Assistant', 'Office Manager', 'Facility Manager', 'Admin Executive'],
  Legal: ['Legal Advisor', 'Compliance Officer', 'Corporate Lawyer', 'Legal Associate'],
  Support: ['Support Executive', 'Customer Service', 'Technical Support', 'Client Success Manager'],
  Purchase: ['Purchase Executive', 'Procurement Manager', 'Sourcing Specialist'],
  Quality: ['Quality Analyst', 'Quality Manager', 'Process Auditor'],
  Logistics: ['Logistics Coordinator', 'Warehouse Manager', 'Transport Manager'],
  Planning: ['Planning Engineer', 'Project Planner', 'Scheduling Specialist']
};

export const CITIES = [
  'Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Chennai', 
  'Kolkata', 'Ahmedabad', 'Hyderabad', 'Jaipur', 'Lucknow',
  'Chandigarh', 'Bhopal', 'Indore', 'Nagpur', 'Surat'
];

export const FIRST_NAMES = [
  'Raj', 'Amit', 'Priya', 'Sunil', 'Neha', 'Vikram', 'Pooja', 'Anil', 'Deepa', 'Rahul',
  'Sanjay', 'Meena', 'Alok', 'Kavita', 'Manoj', 'Ritu', 'Ashok', 'Jyoti', 'Naresh', 'Sangeeta',
  'Vivek', 'Shilpa', 'Arun', 'Anita', 'Rakesh', 'Geeta', 'Pankaj', 'Rekha', 'Dinesh', 'Sarita',
  'Mohan', 'Suman', 'Rajesh', 'Kiran', 'Nitin', 'Divya', 'Gaurav', 'Swati', 'Harish', 'Anjali'
];

export const LAST_NAMES = [
  'Kumar', 'Sharma', 'Verma', 'Singh', 'Gupta', 'Patel', 'Reddy', 'Joshi', 'Malhotra', 'Thakur',
  'Mishra', 'Chauhan', 'Yadav', 'Jha', 'Tiwari', 'Dubey', 'Trivedi', 'Pandey', 'Saxena', 'Choudhary',
  'Aggarwal', 'Mehta', 'Shah', 'Nair', 'Menon', 'Das', 'Sen', 'Ghosh', 'Bose', 'Iyer'
];

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const NAV_ITEMS = [
  'Home', 'Employee', 'Attendance', 'Leave', 'Payroll', 'Reports', 'Settings'
];