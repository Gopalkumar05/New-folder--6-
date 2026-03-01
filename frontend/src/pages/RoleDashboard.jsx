import { useAuth } from '../hooks/useAuth';
import Dashboard from './Dashboard';

// Admin Dashboard
export const AdminDashboard = () => {
  const { user } = useAuth();
  
  return (
    <Dashboard>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Admin Controls</h3>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-2 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100">
              Manage Users
            </button>
            <button className="w-full text-left px-4 py-2 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100">
              System Settings
            </button>
            <button className="w-full text-left px-4 py-2 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100">
              View Reports
            </button>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">System Overview</h3>
          <p className="text-gray-600">
            Welcome back, {user?.fullName}. You have full administrative access.
          </p>
        </div>
      </div>
    </Dashboard>
  );
};

// HR Dashboard
export const HRDashboard = () => {
  return (
    <Dashboard>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">HR Operations</h3>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100">
              Employee Management
            </button>
            <button className="w-full text-left px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100">
              Payroll Processing
            </button>
            <button className="w-full text-left px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100">
              Leave Requests
            </button>
          </div>
        </div>
      </div>
    </Dashboard>
  );
};

// Manager Dashboard
export const ManagerDashboard = () => {
  return (
    <Dashboard>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Team Management</h3>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100">
              Team Attendance
            </button>
            <button className="w-full text-left px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100">
              Performance Reviews
            </button>
            <button className="w-full text-left px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100">
              Team Reports
            </button>
          </div>
        </div>
      </div>
    </Dashboard>
  );
};

// Employee Dashboard
export const EmployeeDashboard = () => {
  return (
    <Dashboard>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Employee Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-2 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100">
              Mark Attendance
            </button>
            <button className="w-full text-left px-4 py-2 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100">
              Apply Leave
            </button>
            <button className="w-full text-left px-4 py-2 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100">
              View Payslip
            </button>
          </div>
        </div>
      </div>
    </Dashboard>
  );
};