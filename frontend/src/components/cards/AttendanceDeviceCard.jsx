// import React, { useState, useEffect } from 'react';
// import { 
//   Clock, MoreVertical, Fingerprint, Smartphone, UserCheck,
//   Monitor, Wifi, WifiOff, Battery, BatteryCharging
// } from 'lucide-react';
// import { ATTENDANCE_TYPES, EMPLOYEE_STATUS } from '../../constants/index';

// const AttendanceDeviceCard = ({ 
//   employees = [], 
//   darkMode = false,
//   onViewAllClick = () => {},
//   onDeviceChange = () => {},
//   refreshInterval = 30000 // 30 seconds
// }) => {
//   const [selectedDevice, setSelectedDevice] = useState('all');
//   const [showDeviceStats, setShowDeviceStats] = useState(true);
//   const [punches, setPunches] = useState([]);
//   const [lastUpdated, setLastUpdated] = useState(new Date());
//   const [isRefreshing, setIsRefreshing] = useState(false);

//   // Generate recent punches from employees data
//   const generateRecentPunches = (employees, count = 20) => {
//     return employees
//       .filter(e => e.status === EMPLOYEE_STATUS.ACTIVE)
//       .sort(() => 0.5 - Math.random())
//       .slice(0, count)
//       .map(e => ({
//         time: `${String(Math.floor(Math.random() * 8) + 8).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
//         empCode: e.empCode,
//         name: e.name,
//         type: e.attendanceType,
//         department: e.department,
//         timestamp: Date.now() - Math.floor(Math.random() * 3600000) // Random time in last hour
//       }))
//       .sort((a, b) => b.timestamp - a.timestamp);
//   };

//   // Get attendance type data for statistics
//   const getAttendanceTypeData = (employees) => {
//     return Object.values(ATTENDANCE_TYPES).map(type => ({
//       name: type,
//       value: employees.filter(e => e.attendanceType === type).length,
//       color: type === ATTENDANCE_TYPES.BIOMETRIC ? '#3B82F6' : 
//              type === ATTENDANCE_TYPES.MOBILE ? '#10B981' : '#F59E0B'
//     }));
//   };

//   // Initialize and refresh data
//   useEffect(() => {
//     if (employees.length > 0) {
//       setPunches(generateRecentPunches(employees));
//     }
//   }, [employees]);

//   // Auto-refresh functionality
//   useEffect(() => {
//     const interval = setInterval(() => {
//       refreshData();
//     }, refreshInterval);

//     return () => clearInterval(interval);
//   }, [employees, refreshInterval]);

//   const refreshData = () => {
//     setIsRefreshing(true);
//     setPunches(generateRecentPunches(employees));
//     setLastUpdated(new Date());
//     setTimeout(() => setIsRefreshing(false), 500);
//   };

//   // Device configuration
//   const devices = [
//     {
//       id: 'all',
//       name: 'All Devices',
//       icon: Monitor,
//       color: darkMode ? '#60A5FA' : '#3B82F6',
//       bgColor: darkMode ? 'bg-blue-900/20' : 'bg-blue-50',
//       textColor: darkMode ? 'text-blue-400' : 'text-blue-600'
//     },
//     {
//       id: ATTENDANCE_TYPES.BIOMETRIC,
//       name: 'Biometric Device',
//       icon: Fingerprint,
//       color: darkMode ? '#60A5FA' : '#3B82F6',
//       bgColor: darkMode ? 'bg-blue-900/20' : 'bg-blue-50',
//       textColor: darkMode ? 'text-blue-400' : 'text-blue-600',
//       location: 'Main Entrance',
//       status: 'online',
//       batteryLevel: 85,
//       lastSync: 'Just now'
//     },
//     {
//       id: ATTENDANCE_TYPES.MOBILE,
//       name: 'Mobile Device',
//       icon: Smartphone,
//       color: darkMode ? '#4ADE80' : '#22C55E',
//       bgColor: darkMode ? 'bg-green-900/20' : 'bg-green-50',
//       textColor: darkMode ? 'text-green-400' : 'text-green-600',
//       location: 'Mobile App',
//       status: 'online',
//       batteryLevel: 92,
//       lastSync: '2 min ago'
//     },
//     {
//       id: ATTENDANCE_TYPES.MANUAL,
//       name: 'Manual Entry',
//       icon: UserCheck,
//       color: darkMode ? '#FBBF24' : '#EAB308',
//       bgColor: darkMode ? 'bg-yellow-900/20' : 'bg-yellow-50',
//       textColor: darkMode ? 'text-yellow-400' : 'text-yellow-600',
//       location: 'Admin Panel',
//       status: 'online',
//       lastSync: '5 min ago'
//     }
//   ];

//   // Filter punches based on selected device
//   const filteredPunches = selectedDevice === 'all' 
//     ? punches 
//     : punches.filter(punch => punch.type === selectedDevice);

//   // Get device statistics
//   const getDeviceStats = () => {
//     const stats = {};
//     devices.forEach(device => {
//       if (device.id !== 'all') {
//         const devicePunches = punches.filter(p => p.type === device.id);
//         const attendanceData = getAttendanceTypeData(employees);
//         const deviceData = attendanceData.find(d => d.name === device.id) || { value: 0 };
        
//         stats[device.id] = {
//           total: devicePunches.length,
//           lastPunch: devicePunches[0]?.time || 'No punches',
//           uniqueEmployees: [...new Set(devicePunches.map(p => p.empCode))].length,
//           totalRegistered: deviceData.value,
//           activeNow: devicePunches.filter(p => {
//             const punchTime = new Date().setHours(
//               parseInt(p.time.split(':')[0]), 
//               parseInt(p.time.split(':')[1])
//             );
//             const now = new Date().setHours(new Date().getHours(), new Date().getMinutes());
//             return Math.abs(now - punchTime) < 600000; // Last 10 minutes
//           }).length
//         };
//       }
//     });
//     return stats;
//   };

//   const deviceStats = getDeviceStats();

//   const getPunchTypeColor = (type) => {
//     switch(type) {
//       case ATTENDANCE_TYPES.BIOMETRIC:
//         return darkMode ? 'bg-blue-400' : 'bg-blue-500';
//       case ATTENDANCE_TYPES.MOBILE:
//         return darkMode ? 'bg-green-400' : 'bg-green-500';
//       case ATTENDANCE_TYPES.MANUAL:
//         return darkMode ? 'bg-yellow-400' : 'bg-yellow-500';
//       default:
//         return darkMode ? 'bg-gray-400' : 'bg-gray-500';
//     }
//   };

//   const getPunchTypeIcon = (type) => {
//     switch(type) {
//       case ATTENDANCE_TYPES.BIOMETRIC:
//         return <Fingerprint className="w-3 h-3" />;
//       case ATTENDANCE_TYPES.MOBILE:
//         return <Smartphone className="w-3 h-3" />;
//       case ATTENDANCE_TYPES.MANUAL:
//         return <UserCheck className="w-3 h-3" />;
//       default:
//         return <Clock className="w-3 h-3" />;
//     }
//   };

//   const getStatusIcon = (status) => {
//     return status === 'online' 
//       ? <Wifi className="w-3 h-3 text-green-500" />
//       : <WifiOff className="w-3 h-3 text-red-500" />;
//   };

//   const getBatteryIcon = (level) => {
//     if (level >= 70) return <BatteryCharging className="w-3 h-3 text-green-500" />;
//     if (level >= 30) return <Battery className="w-3 h-3 text-yellow-500" />;
//     return <Battery className="w-3 h-3 text-red-500" />;
//   };

//   const handleDeviceChange = (deviceId) => {
//     setSelectedDevice(deviceId);
//     onDeviceChange(deviceId);
//   };

//   return (
//     <div className={`p-4 sm:p-6 rounded-xl shadow-sm border transition-all duration-300 ${
//       darkMode 
//         ? 'bg-gray-800 border-gray-700 hover:border-gray-600' 
//         : 'bg-white border-gray-100 hover:border-gray-200'
//     }`}>
//       {/* Header with Refresh */}
//       <div className="flex justify-between items-center mb-4">
//         <div className="flex items-center space-x-2">
//           <div className={`p-2 rounded-lg ${
//             darkMode ? 'bg-gray-700' : 'bg-blue-50'
//           }`}>
//             <Monitor className={`w-4 h-4 ${
//               darkMode ? 'text-blue-400' : 'text-blue-600'
//             }`} />
//           </div>
//           <h2 className={`text-base sm:text-lg font-semibold ${
//             darkMode ? 'text-white' : 'text-gray-900'
//           }`}>
//             Device Attendance
//           </h2>
//         </div>
//         <div className="flex items-center space-x-2">
//           <button
//             onClick={refreshData}
//             disabled={isRefreshing}
//             className={`text-xs px-2 py-1 rounded transition-colors flex items-center space-x-1 ${
//               darkMode 
//                 ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
//                 : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//             } ${isRefreshing ? 'opacity-50 cursor-not-allowed' : ''}`}
//           >
//             <Clock className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
//             <span>Refresh</span>
//           </button>
//           <button
//             onClick={() => setShowDeviceStats(!showDeviceStats)}
//             className={`text-xs px-2 py-1 rounded transition-colors ${
//               darkMode 
//                 ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
//                 : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//             }`}
//           >
//             {showDeviceStats ? 'Show Punches' : 'Show Stats'}
//           </button>
//         </div>
//       </div>

//       {/* Last Updated Info */}
//       <div className={`text-xs mb-3 flex justify-between items-center ${
//         darkMode ? 'text-gray-400' : 'text-gray-500'
//       }`}>
//         <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
//         <span>Total Active: {employees.filter(e => e.status === EMPLOYEE_STATUS.ACTIVE).length}</span>
//       </div>

//       {/* Device Filter Chips */}
//       <div className="flex flex-wrap gap-2 mb-4">
//         {devices.map((device) => {
//           const Icon = device.icon;
//           const isSelected = selectedDevice === device.id;
//           const deviceCount = device.id === 'all' 
//             ? punches.length 
//             : punches.filter(p => p.type === device.id).length;

//           return (
//             <button
//               key={device.id}
//               onClick={() => handleDeviceChange(device.id)}
//               className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
//                 isSelected
//                   ? `${device.bgColor} ${device.textColor} ring-2 ring-offset-2 ${
//                       darkMode ? 'ring-offset-gray-800' : 'ring-offset-white'
//                     }` 
//                   : darkMode
//                     ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//                     : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//               }`}
//             >
//               <Icon className="w-3.5 h-3.5" />
//               <span>{device.name}</span>
//               <span className={`ml-1 px-1.5 rounded-full text-xs ${
//                 isSelected
//                   ? 'bg-white/20'
//                   : darkMode ? 'bg-gray-600' : 'bg-gray-200'
//               }`}>
//                 {deviceCount}
//               </span>
//             </button>
//           );
//         })}
//       </div>

//       {/* Device Statistics Section */}
//       {showDeviceStats ? (
//         <div className="space-y-3 mb-4">
//           {devices.filter(d => d.id !== 'all').map((device) => {
//             const Icon = device.icon;
//             const stats = deviceStats[device.id] || { 
//               total: 0, 
//               lastPunch: 'No punches', 
//               uniqueEmployees: 0,
//               totalRegistered: 0,
//               activeNow: 0
//             };

//             return (
//               <div
//                 key={device.id}
//                 className={`p-3 rounded-lg ${
//                   darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
//                 }`}
//               >
//                 <div className="flex items-center justify-between mb-2">
//                   <div className="flex items-center space-x-2">
//                     <div className={`p-1.5 rounded-lg ${device.bgColor}`}>
//                       <Icon className={`w-4 h-4 ${device.textColor}`} />
//                     </div>
//                     <div>
//                       <p className={`text-sm font-medium ${
//                         darkMode ? 'text-white' : 'text-gray-900'
//                       }`}>
//                         {device.name}
//                       </p>
//                       <p className={`text-xs ${
//                         darkMode ? 'text-gray-400' : 'text-gray-500'
//                       }`}>
//                         {device.location}
//                       </p>
//                     </div>
//                   </div>
//                   <div className="flex items-center space-x-2">
//                     {device.batteryLevel && (
//                       <div className="flex items-center space-x-1">
//                         {getBatteryIcon(device.batteryLevel)}
//                         <span className={`text-xs ${
//                           darkMode ? 'text-gray-400' : 'text-gray-500'
//                         }`}>
//                           {device.batteryLevel}%
//                         </span>
//                       </div>
//                     )}
//                     {getStatusIcon(device.status)}
//                   </div>
//                 </div>

//                 {/* Stats Grid */}
//                 <div className="grid grid-cols-4 gap-2 mt-2">
//                   <div className="text-center">
//                     <p className={`text-lg font-semibold ${
//                       darkMode ? 'text-white' : 'text-gray-900'
//                     }`}>
//                       {stats.total}
//                     </p>
//                     <p className={`text-xs ${
//                       darkMode ? 'text-gray-400' : 'text-gray-500'
//                     }`}>
//                       Today
//                     </p>
//                   </div>
//                   <div className="text-center">
//                     <p className={`text-lg font-semibold ${
//                       darkMode ? 'text-white' : 'text-gray-900'
//                     }`}>
//                       {stats.activeNow}
//                     </p>
//                     <p className={`text-xs ${
//                       darkMode ? 'text-gray-400' : 'text-gray-500'
//                     }`}>
//                       Active Now
//                     </p>
//                   </div>
//                   <div className="text-center">
//                     <p className={`text-lg font-semibold ${
//                       darkMode ? 'text-white' : 'text-gray-900'
//                     }`}>
//                       {stats.totalRegistered}
//                     </p>
//                     <p className={`text-xs ${
//                       darkMode ? 'text-gray-400' : 'text-gray-500'
//                     }`}>
//                       Registered
//                     </p>
//                   </div>
//                   <div className="text-center">
//                     <p className={`text-sm font-medium truncate ${
//                       darkMode ? 'text-white' : 'text-gray-900'
//                     }`}>
//                       {stats.lastPunch}
//                     </p>
//                     <p className={`text-xs ${
//                       darkMode ? 'text-gray-400' : 'text-gray-500'
//                     }`}>
//                       Last Punch
//                     </p>
//                   </div>
//                 </div>

//                 {/* Progress Bar */}
//                 <div className="mt-3">
//                   <div className={`h-1.5 rounded-full overflow-hidden ${
//                     darkMode ? 'bg-gray-600' : 'bg-gray-200'
//                   }`}>
//                     <div 
//                       className="h-full rounded-full transition-all duration-500"
//                       style={{ 
//                         width: `${(stats.total / (stats.totalRegistered || 1)) * 100}%`,
//                         backgroundColor: device.color
//                       }}
//                     />
//                   </div>
//                   <div className={`flex justify-between text-xs mt-1 ${
//                     darkMode ? 'text-gray-400' : 'text-gray-500'
//                   }`}>
//                     <span>Utilization</span>
//                     <span>{((stats.total / (stats.totalRegistered || 1)) * 100).toFixed(1)}%</span>
//                   </div>
//                 </div>

//                 <div className={`mt-2 text-xs flex justify-between ${
//                   darkMode ? 'text-gray-400' : 'text-gray-500'
//                 }`}>
//                   <span>Last Sync: {device.lastSync}</span>
//                   <span>Status: {device.status}</span>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       ) : (
//         /* Recent Punches Section */
//         <>
//           <div className="flex justify-between items-center mb-3">
//             <span className={`text-xs px-2 py-1 rounded ${
//               darkMode 
//                 ? 'text-gray-300 bg-gray-700' 
//                 : 'text-gray-500 bg-gray-100'
//             }`}>
//               Live Updates • {filteredPunches.length} punches today
//             </span>
//             {selectedDevice !== 'all' && (
//               <span className={`text-xs ${
//                 darkMode ? 'text-gray-400' : 'text-gray-500'
//               }`}>
//                 Filtered by {devices.find(d => d.id === selectedDevice)?.name}
//               </span>
//             )}
//           </div>

//           <div className="space-y-3 max-h-[400px] overflow-y-auto custom-scrollbar">
//             {filteredPunches.slice(0, 10).map((punch, index) => (
//               <div 
//                 key={index} 
//                 className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
//                   darkMode 
//                     ? 'bg-gray-700/50 hover:bg-gray-700' 
//                     : 'bg-gray-50 hover:bg-gray-100'
//                 }`}
//               >
//                 <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
//                   <div className={`w-2 h-2 rounded-full flex-shrink-0 ${getPunchTypeColor(punch.type)}`} />
                  
//                   <div className={`p-1 rounded-full flex-shrink-0 ${
//                     darkMode ? 'bg-gray-600' : 'bg-white'
//                   }`}>
//                     <Clock className={`w-4 h-4 ${
//                       darkMode ? 'text-gray-300' : 'text-gray-500'
//                     }`} />
//                   </div>
                  
//                   <span className={`text-xs sm:text-sm font-medium flex-shrink-0 ${
//                     darkMode ? 'text-gray-200' : 'text-gray-900'
//                   }`}>
//                     {punch.time}
//                   </span>
                  
//                   <div className="ml-2 min-w-0">
//                     <p className={`text-xs sm:text-sm font-medium truncate ${
//                       darkMode ? 'text-white' : 'text-gray-900'
//                     }`}>
//                       {punch.name}
//                     </p>
//                     <div className="flex items-center space-x-1 text-xs">
//                       <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
//                         {punch.empCode}
//                       </span>
//                       <span className={darkMode ? 'text-gray-500' : 'text-gray-400'}>•</span>
//                       <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
//                         {punch.department}
//                       </span>
//                       <span className={darkMode ? 'text-gray-500' : 'text-gray-400'}>•</span>
//                       <div className={`flex items-center space-x-1 ${
//                         darkMode ? 'text-gray-400' : 'text-gray-500'
//                       }`}>
//                         {getPunchTypeIcon(punch.type)}
//                         <span>{punch.type}</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
                
//                 <button className={`p-1 rounded-lg transition-colors flex-shrink-0 ml-2 ${
//                   darkMode 
//                     ? 'hover:bg-gray-600 text-gray-400' 
//                     : 'hover:bg-gray-200 text-gray-400'
//                 }`}>
//                   <MoreVertical className="w-4 h-4" />
//                 </button>
//               </div>
//             ))}

//             {filteredPunches.length === 0 && (
//               <div className={`text-center py-8 ${
//                 darkMode ? 'text-gray-400' : 'text-gray-500'
//               }`}>
//                 No punches found for this device
//               </div>
//             )}
//           </div>

//           {/* {filteredPunches.length > 0 && (
//             <button 
//               onClick={onViewAllClick}
//               className={`w-full mt-4 text-sm font-medium py-2 rounded-lg transition-colors ${
//                 darkMode 
//                   ? 'text-blue-400 hover:text-blue-300 hover:bg-gray-700' 
//                   : 'text-blue-600 hover:text-blue-700 hover:bg-blue-50'
//               }`}
//             >
//               View All {filteredPunches.length} Punches →
//             </button>
//           )} */}
//         </>
//       )}
//     </div>
//   );
// };

// export default AttendanceDeviceCard;



import React, { useState, useEffect } from 'react';
import { 
  Clock, MoreVertical, Fingerprint, Smartphone, UserCheck,
  Monitor, Wifi, WifiOff, Battery, BatteryCharging,
  ChevronDown, ChevronUp
} from 'lucide-react';
import { ATTENDANCE_TYPES, EMPLOYEE_STATUS } from '../../constants/index';

const AttendanceDeviceCard = ({ 
  employees = [], 
  darkMode = false,
  onViewAllClick = () => {},
  onDeviceChange = () => {},
  refreshInterval = 30000 // 30 seconds
}) => {
  const [selectedDevice, setSelectedDevice] = useState('all');
  const [showDeviceStats, setShowDeviceStats] = useState(true);
  const [punches, setPunches] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [expandedDevices, setExpandedDevices] = useState({});

  // Generate recent punches from employees data
  const generateRecentPunches = (employees, count = 20) => {
    return employees
      .filter(e => e.status === EMPLOYEE_STATUS.ACTIVE)
      .sort(() => 0.5 - Math.random())
      .slice(0, count)
      .map(e => ({
        time: `${String(Math.floor(Math.random() * 8) + 8).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
        empCode: e.empCode,
        name: e.name,
        type: e.attendanceType,
        department: e.department,
        timestamp: Date.now() - Math.floor(Math.random() * 3600000) // Random time in last hour
      }))
      .sort((a, b) => b.timestamp - a.timestamp);
  };

  // Get attendance type data for statistics
  const getAttendanceTypeData = (employees) => {
    return Object.values(ATTENDANCE_TYPES).map(type => ({
      name: type,
      value: employees.filter(e => e.attendanceType === type).length,
      color: type === ATTENDANCE_TYPES.BIOMETRIC ? '#3B82F6' : 
             type === ATTENDANCE_TYPES.MOBILE ? '#10B981' : '#F59E0B'
    }));
  };

  // Initialize and refresh data
  useEffect(() => {
    if (employees.length > 0) {
      setPunches(generateRecentPunches(employees));
    }
  }, [employees]);

  // Auto-refresh functionality
  useEffect(() => {
    const interval = setInterval(() => {
      refreshData();
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [employees, refreshInterval]);

  const refreshData = () => {
    setIsRefreshing(true);
    setPunches(generateRecentPunches(employees));
    setLastUpdated(new Date());
    setTimeout(() => setIsRefreshing(false), 500);
  };

  // Toggle device expansion
  const toggleDeviceExpansion = (deviceId) => {
    setExpandedDevices(prev => ({
      ...prev,
      [deviceId]: !prev[deviceId]
    }));
  };

  // Device configuration with improved styling
  const devices = [
    {
      id: 'all',
      name: 'All Devices',
      icon: Monitor,
      color: darkMode ? '#60A5FA' : '#3B82F6',
      bgColor: darkMode ? 'bg-blue-900/20' : 'bg-blue-50',
      textColor: darkMode ? 'text-blue-400' : 'text-blue-600',
      hoverColor: darkMode ? 'hover:bg-blue-900/30' : 'hover:bg-blue-100'
    },
    {
      id: ATTENDANCE_TYPES.BIOMETRIC,
      name: 'Biometric Device',
      shortName: 'Biometric',
      icon: Fingerprint,
      color: darkMode ? '#60A5FA' : '#3B82F6',
      bgColor: darkMode ? 'bg-blue-900/20' : 'bg-blue-50',
      textColor: darkMode ? 'text-blue-400' : 'text-blue-600',
      hoverColor: darkMode ? 'hover:bg-blue-900/30' : 'hover:bg-blue-100',
      location: 'Main Entrance',
      status: 'online',
      batteryLevel: 85,
      lastSync: 'Just now'
    },
    {
      id: ATTENDANCE_TYPES.MOBILE,
      name: 'Mobile Device',
      shortName: 'Mobile',
      icon: Smartphone,
      color: darkMode ? '#4ADE80' : '#22C55E',
      bgColor: darkMode ? 'bg-green-900/20' : 'bg-green-50',
      textColor: darkMode ? 'text-green-400' : 'text-green-600',
      hoverColor: darkMode ? 'hover:bg-green-900/30' : 'hover:bg-green-100',
      location: 'Mobile App',
      status: 'online',
      batteryLevel: 92,
      lastSync: '2 min ago'
    },
    {
      id: ATTENDANCE_TYPES.MANUAL,
      name: 'Manual Entry',
      shortName: 'Manual',
      icon: UserCheck,
      color: darkMode ? '#FBBF24' : '#EAB308',
      bgColor: darkMode ? 'bg-yellow-900/20' : 'bg-yellow-50',
      textColor: darkMode ? 'text-yellow-400' : 'text-yellow-600',
      hoverColor: darkMode ? 'hover:bg-yellow-900/30' : 'hover:bg-yellow-100',
      location: 'Admin Panel',
      status: 'online',
      lastSync: '5 min ago'
    }
  ];

  // Filter punches based on selected device
  const filteredPunches = selectedDevice === 'all' 
    ? punches 
    : punches.filter(punch => punch.type === selectedDevice);

  // Get device statistics
  const getDeviceStats = () => {
    const stats = {};
    devices.forEach(device => {
      if (device.id !== 'all') {
        const devicePunches = punches.filter(p => p.type === device.id);
        const attendanceData = getAttendanceTypeData(employees);
        const deviceData = attendanceData.find(d => d.name === device.id) || { value: 0 };
        
        stats[device.id] = {
          total: devicePunches.length,
          lastPunch: devicePunches[0]?.time || 'No punches',
          uniqueEmployees: [...new Set(devicePunches.map(p => p.empCode))].length,
          totalRegistered: deviceData.value,
          activeNow: devicePunches.filter(p => {
            const punchTime = new Date().setHours(
              parseInt(p.time.split(':')[0]), 
              parseInt(p.time.split(':')[1])
            );
            const now = new Date().setHours(new Date().getHours(), new Date().getMinutes());
            return Math.abs(now - punchTime) < 600000; // Last 10 minutes
          }).length,
          recentPunches: devicePunches.slice(0, 5)
        };
      }
    });
    return stats;
  };

  const deviceStats = getDeviceStats();

  const getPunchTypeColor = (type) => {
    switch(type) {
      case ATTENDANCE_TYPES.BIOMETRIC:
        return darkMode ? 'bg-blue-400' : 'bg-blue-500';
      case ATTENDANCE_TYPES.MOBILE:
        return darkMode ? 'bg-green-400' : 'bg-green-500';
      case ATTENDANCE_TYPES.MANUAL:
        return darkMode ? 'bg-yellow-400' : 'bg-yellow-500';
      default:
        return darkMode ? 'bg-gray-400' : 'bg-gray-500';
    }
  };

  const getPunchTypeIcon = (type) => {
    switch(type) {
      case ATTENDANCE_TYPES.BIOMETRIC:
        return <Fingerprint className="w-3 h-3" />;
      case ATTENDANCE_TYPES.MOBILE:
        return <Smartphone className="w-3 h-3" />;
      case ATTENDANCE_TYPES.MANUAL:
        return <UserCheck className="w-3 h-3" />;
      default:
        return <Clock className="w-3 h-3" />;
    }
  };

  const getStatusIcon = (status) => {
    return status === 'online' 
      ? <Wifi className="w-3 h-3 text-green-500" />
      : <WifiOff className="w-3 h-3 text-red-500" />;
  };

  const getBatteryIcon = (level) => {
    if (level >= 70) return <BatteryCharging className="w-3 h-3 text-green-500" />;
    if (level >= 30) return <Battery className="w-3 h-3 text-yellow-500" />;
    return <Battery className="w-3 h-3 text-red-500" />;
  };

  const handleDeviceChange = (deviceId) => {
    setSelectedDevice(deviceId);
    onDeviceChange(deviceId);
  };

  return (
    <div className={`p-4 sm:p-6 rounded-xl shadow-sm border transition-all duration-300 ${
      darkMode 
        ? 'bg-gray-800 border-gray-700 hover:border-gray-600' 
        : 'bg-white border-gray-100 hover:border-gray-200'
    }`}>
      {/* Header with Refresh */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
        <div className="flex items-center space-x-2">
          <div className={`p-2 rounded-lg ${
            darkMode ? 'bg-gray-700' : 'bg-blue-50'
          }`}>
            <Monitor className={`w-4 h-4 ${
              darkMode ? 'text-blue-400' : 'text-blue-600'
            }`} />
          </div>
          <h2 className={`text-base sm:text-lg font-semibold ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Device Attendance
          </h2>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={refreshData}
            disabled={isRefreshing}
            className={`text-xs px-2 py-1 rounded transition-colors flex items-center space-x-1 ${
              darkMode 
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            } ${isRefreshing ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Clock className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span className="hidden xs:inline">Refresh</span>
          </button>
          <button
            onClick={() => setShowDeviceStats(!showDeviceStats)}
            className={`text-xs px-2 py-1 rounded transition-colors ${
              darkMode 
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {showDeviceStats ? 'Show Punches' : 'Show Stats'}
          </button>
        </div>
      </div>

      {/* Last Updated Info */}
      <div className={`text-xs mb-3 flex flex-col xs:flex-row xs:justify-between xs:items-center gap-1 ${
        darkMode ? 'text-gray-400' : 'text-gray-500'
      }`}>
        <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
        <span>Total Active: {employees.filter(e => e.status === EMPLOYEE_STATUS.ACTIVE).length}</span>
      </div>

      {/* Device Filter Chips - Improved Responsive Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {devices.map((device) => {
          const Icon = device.icon;
          const isSelected = selectedDevice === device.id;
          const deviceCount = device.id === 'all' 
            ? punches.length 
            : punches.filter(p => p.type === device.id).length;

          return (
            <button
              key={device.id}
              onClick={() => handleDeviceChange(device.id)}
              className={`
                flex flex-col items-center justify-center p-2 rounded-lg text-xs font-medium 
                transition-all min-h-[70px] w-full
                ${isSelected
                  ? `${device.bgColor} ${device.textColor} ring-2 ring-offset-2 ${
                      darkMode ? 'ring-offset-gray-800' : 'ring-offset-white'
                    }` 
                  : darkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }
              `}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-xs text-center leading-tight">
                <span className="hidden sm:inline">{device.name}</span>
                <span className="sm:hidden">{device.shortName || device.name}</span>
              </span>
              <span className={`mt-1 px-1.5 rounded-full text-[10px] ${
                isSelected
                  ? 'bg-white/20'
                  : darkMode ? 'bg-gray-600' : 'bg-gray-200'
              }`}>
                {deviceCount}
              </span>
            </button>
          );
        })}
      </div>

      {/* Device Statistics Section - Improved with expandable cards */}
      {showDeviceStats ? (
        <div className="space-y-3 mb-4">
          {devices.filter(d => d.id !== 'all').map((device) => {
            const Icon = device.icon;
            const stats = deviceStats[device.id] || { 
              total: 0, 
              lastPunch: 'No punches', 
              uniqueEmployees: 0,
              totalRegistered: 0,
              activeNow: 0,
              recentPunches: []
            };
            const isExpanded = expandedDevices[device.id];

            return (
              <div
                key={device.id}
                className={`p-4 rounded-lg transition-all ${
                  darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
                }`}
              >
                {/* Device Header - Always Visible */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-1">
                    <div className={`p-2 rounded-lg ${device.bgColor}`}>
                      <Icon className={`w-5 h-5 ${device.textColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className={`text-sm font-medium truncate ${
                          darkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {device.name}
                        </p>
                        <div className="flex items-center space-x-2 ml-2">
                          {device.batteryLevel && (
                            <div className="flex items-center space-x-1">
                              {getBatteryIcon(device.batteryLevel)}
                              <span className={`text-xs hidden sm:inline ${
                                darkMode ? 'text-gray-400' : 'text-gray-500'
                              }`}>
                                {device.batteryLevel}%
                              </span>
                            </div>
                          )}
                          {getStatusIcon(device.status)}
                          <button
                            onClick={() => toggleDeviceExpansion(device.id)}
                            className={`p-1 rounded-lg transition-colors ${
                              darkMode 
                                ? 'hover:bg-gray-600 text-gray-400' 
                                : 'hover:bg-gray-200 text-gray-500'
                            }`}
                          >
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                      <p className={`text-xs ${
                        darkMode ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        {device.location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Compact Stats - Always Visible */}
                <div className="grid grid-cols-4 gap-2 mt-3">
                  <div className="text-center">
                    <p className={`text-lg font-semibold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {stats.total}
                    </p>
                    <p className={`text-xs ${
                      darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Today
                    </p>
                  </div>
                  <div className="text-center">
                    <p className={`text-lg font-semibold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {stats.activeNow}
                    </p>
                    <p className={`text-xs ${
                      darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Active
                    </p>
                  </div>
                  <div className="text-center">
                    <p className={`text-lg font-semibold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {stats.totalRegistered}
                    </p>
                    <p className={`text-xs ${
                      darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Registered
                    </p>
                  </div>
                  <div className="text-center">
                    <p className={`text-sm font-medium truncate ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {stats.lastPunch}
                    </p>
                    <p className={`text-xs ${
                      darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Last
                    </p>
                  </div>
                </div>

                {/* Progress Bar - Always Visible */}
                <div className="mt-3">
                  <div className={`h-1.5 rounded-full overflow-hidden ${
                    darkMode ? 'bg-gray-600' : 'bg-gray-200'
                  }`}>
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ 
                        width: `${(stats.total / (stats.totalRegistered || 1)) * 100}%`,
                        backgroundColor: device.color
                      }}
                    />
                  </div>
                  <div className={`flex justify-between text-xs mt-1 ${
                    darkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    <span>Utilization</span>
                    <span>{((stats.total / (stats.totalRegistered || 1)) * 100).toFixed(1)}%</span>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="mt-4 space-y-3">
                    {/* Recent Punches */}
                    {stats.recentPunches.length > 0 && (
                      <div>
                        <p className={`text-xs font-medium mb-2 ${
                          darkMode ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          Recent Punches:
                        </p>
                        <div className="space-y-2">
                          {stats.recentPunches.map((punch, idx) => (
                            <div key={idx} className="flex items-center justify-between text-xs">
                              <div className="flex items-center space-x-2">
                                <div className={`w-1.5 h-1.5 rounded-full ${getPunchTypeColor(punch.type)}`} />
                                <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                                  {punch.name}
                                </span>
                              </div>
                              <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                                {punch.time}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Device Info */}
                    <div className={`grid grid-cols-2 gap-2 text-xs pt-2 border-t ${
                      darkMode ? 'border-gray-600' : 'border-gray-200'
                    }`}>
                      <div>
                        <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Last Sync: </span>
                        <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{device.lastSync}</span>
                      </div>
                      <div>
                        <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Status: </span>
                        <span className="text-green-500 capitalize">{device.status}</span>
                      </div>
                      <div>
                        <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Unique Users: </span>
                        <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{stats.uniqueEmployees}</span>
                      </div>
                      <div>
                        <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Battery: </span>
                        <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{device.batteryLevel}%</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Recent Punches Section - Improved Layout */
        <>
          <div className="flex flex-col xs:flex-row xs:justify-between xs:items-center gap-2 mb-3">
            <span className={`text-xs px-2 py-1 rounded inline-block ${
              darkMode 
                ? 'text-gray-300 bg-gray-700' 
                : 'text-gray-500 bg-gray-100'
            }`}>
              Live Updates • {filteredPunches.length} punches today
            </span>
            {selectedDevice !== 'all' && (
              <span className={`text-xs ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Filtered by {devices.find(d => d.id === selectedDevice)?.name}
              </span>
            )}
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto custom-scrollbar pr-1">
            {filteredPunches.slice(0, 15).map((punch, index) => (
              <div 
                key={index} 
                className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                  darkMode 
                    ? 'bg-gray-700/50 hover:bg-gray-700' 
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center space-x-3 min-w-0 flex-1">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${getPunchTypeColor(punch.type)}`} />
                  
                  <div className={`p-1.5 rounded-full flex-shrink-0 ${
                    darkMode ? 'bg-gray-600' : 'bg-white'
                  }`}>
                    <Clock className={`w-3 h-3 ${
                      darkMode ? 'text-gray-300' : 'text-gray-500'
                    }`} />
                  </div>
                  
                  <span className={`text-xs sm:text-sm font-medium flex-shrink-0 ${
                    darkMode ? 'text-gray-200' : 'text-gray-900'
                  }`}>
                    {punch.time}
                  </span>
                  
                  <div className="min-w-0 flex-1">
                    <p className={`text-xs sm:text-sm font-medium truncate ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {punch.name}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2 text-[10px] sm:text-xs">
                      <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                        {punch.empCode}
                      </span>
                      <span className="hidden xs:inline">•</span>
                      <span className="hidden xs:inline truncate max-w-[100px]">
                        {punch.department}
                      </span>
                      <span className="xs:inline">•</span>
                      <div className={`flex items-center space-x-1 ${
                        darkMode ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        {getPunchTypeIcon(punch.type)}
                        <span className="hidden sm:inline">{punch.type}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <button className={`p-1.5 rounded-lg transition-colors flex-shrink-0 ml-2 ${
                  darkMode 
                    ? 'hover:bg-gray-600 text-gray-400' 
                    : 'hover:bg-gray-200 text-gray-400'
                }`}>
                  <MoreVertical className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {filteredPunches.length === 0 && (
              <div className={`text-center py-12 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                No punches found for this device
              </div>
            )}
          </div>

          {filteredPunches.length > 0 && filteredPunches.length > 15 && (
            <button 
              onClick={onViewAllClick}
              className={`w-full mt-4 text-sm font-medium py-3 rounded-lg transition-colors ${
                darkMode 
                  ? 'text-blue-400 hover:text-blue-300 hover:bg-gray-700' 
                  : 'text-blue-600 hover:text-blue-700 hover:bg-blue-50'
              }`}
            >
              View All {filteredPunches.length} Punches →
            </button>
          )}
        </>
      )}

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: ${darkMode ? '#374151' : '#f1f1f1'};
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: ${darkMode ? '#4B5563' : '#888'};
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: ${darkMode ? '#6B7280' : '#555'};
        }
      `}</style>
    </div>
  );
};

export default AttendanceDeviceCard;