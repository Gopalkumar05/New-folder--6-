import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { 
  User, 
  LogOut, 
  Calendar, 
  Clock, 
  Briefcase, 
  Mail,
  Phone,
  MapPin,
  Award,
  TrendingUp
} from 'lucide-react';

const Dashboard = () => {
  const { user, logout, loading } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format date
  const formattedDate = currentTime.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const formattedTime = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  // Get role-based styling
  const getRoleStyles = () => {
    switch(user?.role) {
      case 'admin':
        return {
          bg: 'from-purple-500 to-purple-700',
          lightBg: 'bg-purple-50',
          text: 'text-purple-600',
          border: 'border-purple-200',
          icon: 'text-purple-500'
        };
      case 'hr':
        return {
          bg: 'from-blue-500 to-blue-700',
          lightBg: 'bg-blue-50',
          text: 'text-blue-600',
          border: 'border-blue-200',
          icon: 'text-blue-500'
        };
      case 'manager':
        return {
          bg: 'from-green-500 to-green-700',
          lightBg: 'bg-green-50',
          text: 'text-green-600',
          border: 'border-green-200',
          icon: 'text-green-500'
        };
      default:
        return {
          bg: 'from-orange-500 to-orange-700',
          lightBg: 'bg-orange-50',
          text: 'text-orange-600',
          border: 'border-orange-200',
          icon: 'text-orange-500'
        };
    }
  };

  const styles = getRoleStyles();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <p className="text-red-600">Not authenticated. Please login.</p>
          <button 
            onClick={() => window.location.href = '/login'}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header with gradient based on role */}
      <div className={`bg-gradient-to-r ${styles.bg} text-white`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Pezzi Dashboard</h1>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition-all"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Card - Main focus on name and role */}
        <div className={`bg-white rounded-2xl shadow-xl p-8 mb-8 border-l-8 ${styles.border}`}>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-6">
              {/* Avatar with role-based color */}
              <div className={`w-20 h-20 rounded-full ${styles.lightBg} flex items-center justify-center`}>
                <User className={`w-10 h-10 ${styles.icon}`} />
              </div>
              
              <div>
                {/* User Name - Large and prominent */}
                <h2 className="text-4xl font-bold text-gray-800 mb-2">
                  Welcome, {user.fullName || user.username}!
                </h2>
                
                {/* Role Badge - Clearly visible */}
                <div className="flex items-center gap-3">
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${styles.lightBg} ${styles.text}`}>
                    {user.role?.charAt(0).toUpperCase() + user.role?.slice(1)}
                  </span>
                  
                  {user.isDemoAccount && (
                    <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold">
                      Demo Account
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Date/Time Display */}
            <div className="text-right">
              <p className="text-lg text-gray-600">{formattedDate}</p>
              <p className="text-3xl font-bold text-gray-800">{formattedTime}</p>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Today's Attendance</p>
                <p className="text-2xl font-bold text-gray-800">Present</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Check-in Time</p>
                <p className="text-2xl font-bold text-gray-800">09:00 AM</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Working Hours</p>
                <p className="text-2xl font-bold text-gray-800">6h 30m</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* User Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <User className={`w-5 h-5 ${styles.icon}`} />
              Personal Information
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-600">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{user.email || 'Not provided'}</span>
              </div>
              
              <div className="flex items-center gap-3 text-gray-600">
                <Briefcase className="w-4 h-4" />
                <span className="text-sm">{user.position || 'Not specified'}</span>
              </div>
              
              <div className="flex items-center gap-3 text-gray-600">
                <Award className="w-4 h-4" />
                <span className="text-sm">Employee ID: {user.id || 'EMP001'}</span>
              </div>
            </div>
          </div>

          {/* Department & Role Information */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Briefcase className={`w-5 h-5 ${styles.icon}`} />
              Department Info
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-600">
                <span className="text-sm font-medium w-24">Department:</span>
                <span className="text-sm">{user.department || 'Not assigned'}</span>
              </div>
              
              <div className="flex items-center gap-3 text-gray-600">
                <span className="text-sm font-medium w-24">Role:</span>
                <span className={`text-sm font-semibold ${styles.text}`}>
                  {user.role?.charAt(0).toUpperCase() + user.role?.slice(1)}
                </span>
              </div>
              
              <div className="flex items-center gap-3 text-gray-600">
                <span className="text-sm font-medium w-24">Access Level:</span>
                <span className="text-sm">
                  {user.role === 'admin' ? 'Full Access' : 
                   user.role === 'hr' ? 'HR Management' :
                   user.role === 'manager' ? 'Team Management' : 'Basic Access'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Role-Specific Message */}
        <div className={`mt-8 p-4 ${styles.lightBg} rounded-xl border ${styles.border}`}>
          <p className={`text-sm ${styles.text} text-center`}>
            {user.role === 'admin' && "You have full administrative access to all features."}
            {user.role === 'hr' && "You can manage employee attendance, payroll, and HR operations."}
            {user.role === 'manager' && "You can view and manage your team's attendance and performance."}
            {user.role === 'employee' && "You can mark your attendance and view your payroll information."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;