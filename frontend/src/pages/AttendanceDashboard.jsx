

// import React, { useState, useEffect } from 'react';
// import { 
//   Users, Clock, AlertCircle, CheckCircle, XCircle, 
//   Calendar, MapPin, Home, Bell, UserPlus,
//   Settings, Menu, Moon, Sun, ChevronLeft, ChevronRight,
//   LayoutDashboard, Clock3, CalendarDays, FileSpreadsheet, TrendingUp,
//   Briefcase, LogOut, HelpCircle, FileText, Shield, Eye, EyeOff,
//   ChevronDown, ChevronUp, Calendar as CalendarIcon, Phone, Megaphone
// } from 'lucide-react';
// import { useDashboard } from '../hooks/useDashboard';
// import StatCard from '../components/dashboard/StatCard';
// import AttendanceDeviceCard from '../components/cards/AttendanceDeviceCard';
// import FeatureToggle from '../components/dashboard/FeatureToggle';
// import SearchAndFilter from '../components/dashboard/SearchAndFilter';
// import EmployeeTable from '../components/dashboard/EmployeeTable';
// import AttendanceChart from '../components/charts/AttendanceChart';
// import DepartmentPieChart from '../components/charts/DepartmentPieChart';
// import PerformanceRadarChart from '../components/charts/PerformanceRadarChart';
// import TrendComposedChart from '../components/charts/TrendComposedChart';
// import RecentPunchesCard from '../components/cards/RecentPunchesCard';
// //import AttendanceTypeCard from '../components/cards/AttendanceTypeCard';
// import CombinedEventsCard from '../components/cards/CombinedEventsCard';
// import logo from '../assets/logo.png'
// import { COLORS } from '../constants/index';
// import { generateEmployees } from '../utils/dataGenerator';

// // Main Navigation Items (Top in Navbar)
// const MAIN_NAV_ITEMS = [
//   { name: 'Home', icon: Home, path: '/' },
//   { name: 'Employee', icon: Users, path: '/employees' },
//   { name: 'Attendance', icon: Clock3, path: '/attendance' },
//   { name: 'Leave', icon: CalendarDays, path: '/leave' },
//   { name: 'Payroll', icon: FileSpreadsheet, path: '/payroll' },
// ];

// // Manage Section Dropdown Items
// const MANAGE_ITEMS = [
//   { name: 'Important Dates', icon: Calendar },
//   { name: 'Important Number', icon: Phone },
//   { name: 'Announcement', icon: Megaphone },
// ];

// // Report Section Dropdown Items
// const REPORT_ITEMS = [
//   { name: 'View Important Dates', icon: Calendar },
//   { name: 'Calendar', icon: CalendarIcon },
//   { name: 'Complete Session Calendar', icon: CalendarDays },
// ];

// // Sidebar Navigation Items (with Manage and Report as dropdowns)
// const SIDEBAR_ITEMS = [
//   { 
//     name: 'Dashboard', 
//     icon: LayoutDashboard,
//     hasDropdown: false
//   },
//   { 
//     name: 'MANAGE', 
//     icon: Settings,
//     hasDropdown: true,
//     dropdownItems: MANAGE_ITEMS
//   },
//   { 
//     name: 'REPORT', 
//     icon: TrendingUp,
//     hasDropdown: true,
//     dropdownItems: REPORT_ITEMS
//   },
//   // { name: 'Documents', icon: FileText, hasDropdown: false },
//   // { name: 'Help', icon: HelpCircle, hasDropdown: false },
//   // { name: 'Security', icon: Shield, hasDropdown: false },
//   { name: 'Settings', icon: Settings, hasDropdown: false },
// ];

// // Component visibility options
// const COMPONENT_VISIBILITY = {
//   statsCards: { name: 'Statistics Cards', default: true },
//   charts: { name: 'Charts', default: true },
//   recentPunches: { name: 'Recent Punches', default: true },
//   employeeTable: { name: 'Employee Table', default: true },
//   performanceCharts: { name: 'Performance Charts', default: true },
//   importantSection: { name: 'Important Section', default: true },
//   combinedEvents: { name: 'Combined Events', default: true },
//   searchAndFilter: { name: 'Search & Filter', default: true },
// };

// // Important Dates and Numbers
// const IMPORTANT_DATES = [
//   { title: 'Board Meeting', date: 'Mar 15, 2026', type: 'meeting' },
//   { title: 'Salary Day', date: 'Apr 01, 2026', type: 'payroll' },
//   { title: 'Company Holiday', date: 'Apr 15, 2026', type: 'holiday' },
//   { title: 'Review Cycle', date: 'Apr 30, 2026', type: 'review' },
// ];

// const IMPORTANT_NUMBERS = [
//   { label: 'Emergency', number: '+91 12345 67890', type: 'emergency' },
//   { label: 'IT Support', number: '+91 98765 43210', type: 'it' },
//   { label: 'HR Helpline', number: '+91 11223 44556', type: 'hr' },
//   { label: 'Security', number: '+91 55667 88990', type: 'security' },
// ];

// const ANNOUNCEMENTS = [
//   { 
//     title: 'Office Closed on Holi', 
//     date: 'Mar 25, 2026', 
//     priority: 'high',
//     description: 'Office will remain closed on account of Holi festival.'
//   },
//   { 
//     title: 'New HR Policy Update', 
//     date: 'Mar 20, 2026', 
//     priority: 'medium',
//     description: 'Updated HR policies regarding work from home effective from April.'
//   },
//   { 
//     title: 'Team Building Event', 
//     date: 'Mar 28, 2026', 
//     priority: 'low',
//     description: 'Annual team building event at resort. Mandatory for all employees.'
//   },
//   {
//     title: 'System Maintenance',
//     date: 'Mar 18, 2026',
//     priority: 'high',
//     description: 'HR system will be down for maintenance from 2 AM to 4 AM.'
//   },
//    {
//     title: 'System Maintenance',
//     date: 'Mar 18, 2026',
//     priority: 'high',
//     description: 'HR system will be down for maintenance from 2 AM to 4 AM.'
//   }
// ];

// const AttendanceDashboard = () => {
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);
//   const [activeMenuItem, setActiveMenuItem] = useState('Home');
//   const [activeSidebarItem, setActiveSidebarItem] = useState('Dashboard');
//   const [showImportantSection, setShowImportantSection] = useState('dates');
//   const [showSettings, setShowSettings] = useState(false);
//   const [isHovering, setIsHovering] = useState(false);
//   const [expandedDropdowns, setExpandedDropdowns] = useState({});
//   const [activeDropdownItem, setActiveDropdownItem] = useState(null);
//     const [employees] = useState(generateEmployees(100));
//   const [componentVisibility, setComponentVisibility] = useState(
//     Object.keys(COMPONENT_VISIBILITY).reduce((acc, key) => {
//       acc[key] = COMPONENT_VISIBILITY[key].default;
//       return acc;
//     }, {})
//   );

//   // Handle sidebar hover for expand/collapse
//   useEffect(() => {
//     let timeoutId;
//     if (sidebarCollapsed && isHovering) {
//       timeoutId = setTimeout(() => {
//         setSidebarCollapsed(false);
//       }, 200);
//     } else if (!sidebarCollapsed && !isHovering && !mobileSidebarOpen) {
//       timeoutId = setTimeout(() => {
//         setSidebarCollapsed(true);
//       }, 500);
//     }
//     return () => clearTimeout(timeoutId);
//   }, [isHovering, sidebarCollapsed, mobileSidebarOpen]);

//   const {
//     stats,
//     departmentData,
//     attendanceTypeData,
//     last7DaysData,
//     recentPunches,
//     birthdays,
//     anniversaries,
//     leaveRequests,
//     trendData,
//     deptPerformance,
//     loading,
//     searchTerm,
//     setSearchTerm,
//     selectedDepartment,
//     setSelectedDepartment,
//     currentPage,
//     setCurrentPage,
//     totalPages,
//     itemsPerPage,
//     filteredEmployees,
//     paginatedEmployees,
//     filters,
//     updateFilter,
//     resetFilters,
//     featureToggles,
//     toggleFeature
//   } = useDashboard(500);

//   const attendanceStats = [
//     { name: 'ACTIVE USER', value: stats.activeUsers, color: COLORS.primary, icon: Users },
//     { name: 'ON TIME', value: stats.todayAttendance.onTime, color: COLORS.success, icon: CheckCircle },
//     { name: 'LATE', value: stats.todayAttendance.late, color: COLORS.warning, icon: AlertCircle },
//     { name: 'ABSENT', value: stats.todayAttendance.absent, color: COLORS.danger, icon: XCircle },
//     { name: 'LEAVE', value: stats.todayAttendance.leave, color: COLORS.purple, icon: Calendar },
//     { name: 'TOUR', value: stats.todayAttendance.tour, color: COLORS.pink, icon: MapPin },
//     { name: 'HOLIDAY', value: stats.todayAttendance.holiday, color: COLORS.teal, icon: Clock },
//     { name: 'WEEKLY OFF', value: stats.todayAttendance.weeklyOff, color: COLORS.gray, icon: Home },
//   ];

//   const toggleComponentVisibility = (key) => {
//     setComponentVisibility(prev => ({
//       ...prev,
//       [key]: !prev[key]
//     }));
//   };

//   const toggleDropdown = (itemName) => {
//     if (sidebarCollapsed) return; // Don't toggle dropdowns when sidebar is collapsed
    
//     setExpandedDropdowns(prev => ({
//       ...prev,
//       [itemName]: !prev[itemName]
//     }));
//   };

//   const handleSidebarItemClick = (itemName, dropdownItem = null) => {
//     if (dropdownItem) {
//       setActiveDropdownItem(dropdownItem);
//       // Handle dropdown item actions here
//       console.log(`Clicked on ${dropdownItem} under ${itemName}`);
      
//       // You can add specific logic for each dropdown item
//       if (dropdownItem === 'Important Dates') {
//         setShowImportantSection('dates');
//       } else if (dropdownItem === 'Important Number') {
//         setShowImportantSection('numbers');
//       } else if (dropdownItem === 'Announcement') {
//         setShowImportantSection('announcements');
//       }
//     } else {
//       setActiveSidebarItem(itemName);
//       if (itemName === 'Settings') {
//         setShowSettings(!showSettings);
//       } else {
//         setShowSettings(false);
//       }
//     }
//     setMobileSidebarOpen(false);
//     if (window.innerWidth < 1024) {
//       setMobileSidebarOpen(false);
//     }
//   };

//   const renderSidebarItem = (item, index) => {
//     const isExpanded = expandedDropdowns[item.name];
//     const hasDropdown = item.hasDropdown && !sidebarCollapsed;

//     return (
//       <div key={item.name}>
//         <a
//           href="#"
//           onClick={(e) => {
//             e.preventDefault();
//             if (hasDropdown) {
//               toggleDropdown(item.name);
//             } else {
//               handleSidebarItemClick(item.name);
//             }
//           }}
//           className={`
//             flex items-center px-4 py-3 mb-1 mx-2 rounded-lg
//             transition-all duration-200 relative group cursor-pointer
//             ${!sidebarCollapsed ? 'justify-between' : 'justify-center'}
//             ${activeSidebarItem === item.name && !hasDropdown
//               ? darkMode 
//                 ? 'bg-blue-600 text-white' 
//                 : 'bg-blue-50 text-blue-600'
//               : darkMode
//                 ? 'text-gray-300 hover:bg-gray-700'
//                 : 'text-gray-600 hover:bg-gray-100'
//             }
//             ${hasDropdown ? 'font-semibold' : ''}
//             ${item.name === 'MANAGE' || item.name === 'REPORT' ? 'text-sm uppercase tracking-wider mt-4' : ''}
//           `}
//         >
//           <div className="flex items-center">
//             <item.icon className={`w-5 h-5 flex-shrink-0 ${!sidebarCollapsed ? 'mr-3' : ''}`} />
//             {!sidebarCollapsed && (
//               <span className="text-sm font-medium truncate">{item.name}</span>
//             )}
//           </div>
          
//           {hasDropdown && !sidebarCollapsed && (
//             <span className="ml-2">
//               {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
//             </span>
//           )}

//           {sidebarCollapsed && (
//             <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none">
//               {item.name}
//             </div>
//           )}
//         </a>

//         {/* Dropdown Items */}
//         {hasDropdown && isExpanded && !sidebarCollapsed && (
//           <div className="ml-8 mt-1 mb-2 space-y-1">
//             {item.dropdownItems.map((dropdownItem, idx) => (
//               <a
//                 key={idx}
//                 href="#"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   handleSidebarItemClick(item.name, dropdownItem.name);
//                 }}
//                 className={`
//                   flex items-center px-4 py-2 rounded-lg text-sm
//                   transition-all duration-200 group cursor-pointer
//                   ${activeDropdownItem === dropdownItem.name
//                     ? darkMode
//                       ? 'bg-blue-600 text-white'
//                       : 'bg-blue-50 text-blue-600'
//                     : darkMode
//                       ? 'text-gray-400 hover:bg-gray-700 hover:text-gray-200'
//                       : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
//                   }
//                 `}
//               >
//                 <dropdownItem.icon className="w-4 h-4 mr-3 flex-shrink-0" />
//                 <span className="truncate">{dropdownItem.name}</span>
//               </a>
//             ))}
//           </div>
//         )}
//       </div>
//     );
//   };

//   if (loading) {
//     return (
//       <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
//           <p className={`mt-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Loading dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} flex`}>
//       {/* Mobile Sidebar Overlay */}
//       {mobileSidebarOpen && (
//         <div 
//           className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
//           onClick={() => setMobileSidebarOpen(false)}
//         />
//       )}

//       {/* Sidebar */}
//       <aside 
//         className={`
//           fixed lg:static inset-y-0 left-0 z-50
//           transform transition-all duration-300 ease-in-out
//           ${sidebarCollapsed ? 'w-20' : 'w-64'}
//           ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
//           ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}
//           border-r shadow-lg flex flex-col
//           overflow-y-auto
//         `}
//         onMouseEnter={() => setIsHovering(true)}
//         onMouseLeave={() => setIsHovering(false)}
//         style={{ height: '100vh' }}
//       >
//         {/* Sidebar Header with Logo */}
//         <div className={`p-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} flex-shrink-0 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
//           <div className="flex items-center justify-between">
//             {!sidebarCollapsed ? (
//               <div className="flex items-center space-x-3">
//                 <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
//                   <img 
//                     src={logo} 
//                     alt="Pezzi Softech Logo"
//                     className="w-full h-full object-contain"
//                     onError={(e) => {
//                       e.target.onerror = null;
//                       e.target.src = 'https://via.placeholder.com/40';
//                     }}
//                   />
//                 </div>
//                 <div>
//                   <span className={`font-semibold text-lg block truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                    Softech India LLP
//                   </span>
//                 </div>
//               </div>
//             ) : (
//               <div className="w-10 h-10 rounded-lg overflow-hidden mx-auto">
//                 <img 
//                   src={logo} 
//                   alt="Pezzi Softech"
//                   className="w-full h-full object-contain"
//                   onError={(e) => {
//                     e.target.onerror = null;
//                     e.target.src = 'https://via.placeholder.com/40';
//                   }}
//                 />
//               </div>
//             )}
//             <button
//               onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
//               className={`hidden lg:block p-1 rounded-lg flex-shrink-0 ${
//                 darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'
//               }`}
//             >
//               {sidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
//             </button>
//           </div>
//         </div>

//         {/* Sidebar Navigation Items */}
//         <nav className="flex-1 py-4">
//           {SIDEBAR_ITEMS.map((item, index) => renderSidebarItem(item, index))}
//         </nav>

//         {/* Logout Button at Bottom */}
//         <div className={`p-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'} flex-shrink-0`}>
//           <button
//             className={`
//               flex items-center w-full px-4 py-2 rounded-lg
//               transition-all duration-200
//               ${!sidebarCollapsed ? 'justify-start' : 'justify-center'}
//               ${darkMode ? 'text-gray-400 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-100'}
//             `}
//           >
//             <LogOut className={`w-5 h-5 ${!sidebarCollapsed ? 'mr-3' : ''}`} />
//             {!sidebarCollapsed && <span className="text-sm font-medium">Logout</span>}
//           </button>
//         </div>
//       </aside>

//       {/* Main Content Area */}
//       <div className="flex-1 flex flex-col h-screen overflow-hidden">
//         {/* Header with Main Navigation */}
//         <header className={`
//           sticky top-0 z-30 shadow-sm flex-shrink-0
//           ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}
//           border-b
//         `}>
//           <div className="px-4 sm:px-6 lg:px-8 py-2">
//             <div className="flex items-center justify-between">
//               {/* Mobile menu button */}
//               <button
//                 onClick={() => setMobileSidebarOpen(true)}
//                 className="lg:hidden p-2 rounded-lg"
//               >
//                 <Menu className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
//               </button>

//               {/* Main Navigation Items */}
//               <nav className="hidden lg:flex items-center space-x-1">
//                 {MAIN_NAV_ITEMS.map((item) => (
//                   <button
//                     key={item.name}
//                     onClick={() => setActiveMenuItem(item.name)}
//                     className={`
//                       flex items-center px-4 py-2 rounded-lg text-sm font-medium
//                       transition-all duration-200
//                       ${activeMenuItem === item.name
//                         ? darkMode
//                           ? 'bg-blue-600 text-white'
//                           : 'bg-blue-50 text-blue-600'
//                         : darkMode
//                           ? 'text-gray-300 hover:bg-gray-700'
//                           : 'text-gray-600 hover:bg-gray-100'
//                       }
//                     `}
//                   >
//                     <item.icon className="w-4 h-4 mr-2" />
//                     {item.name}
//                   </button>
//                 ))}
//               </nav>

//               {/* Right Section */}
//               <div className="flex items-center space-x-3">
//                 {/* Dark Mode Toggle */}
//                 <button
//                   onClick={() => setDarkMode(!darkMode)}
//                   className={`p-2 rounded-lg ${
//                     darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
//                   }`}
//                 >
//                   {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
//                 </button>

//                 {/* Notification */}
//                 <button className={`relative p-2 rounded-lg ${
//                   darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
//                 }`}>
//                   <Bell className="w-5 h-5" />
//                   <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">3</span>
//                 </button>

//                 {/* User Profile */}
//                 <div className="flex items-center space-x-3">
//                   <div className="text-right hidden sm:block">
//                     <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                       Admin User
//                     </p>
//                     <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
//                       admin@pezzi.com
//                     </p>
//                   </div>
//                   <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
//                     <span className="text-white font-semibold">A</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Main Content - Scrollable Area */}
//         <main className={`
//           flex-1 overflow-y-auto
//           ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}
//         `}>
//           <div className="px-4 sm:px-6 lg:px-8 py-6">
//             {/* Settings Panel */}
//             {showSettings && (
//               <div className={`mb-6 p-4 rounded-xl border ${
//                 darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
//               }`}>
//                 <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                   Component Visibility Settings
//                 </h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                   {Object.entries(COMPONENT_VISIBILITY).map(([key, { name }]) => (
//                     <div key={key} className="flex items-center justify-between p-3 border rounded-lg">
//                       <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
//                         {name}
//                       </span>
//                       <button
//                         onClick={() => toggleComponentVisibility(key)}
//                         className={`
//                           relative inline-flex h-6 w-11 items-center rounded-full
//                           transition-colors focus:outline-none
//                           ${componentVisibility[key] ? 'bg-blue-600' : darkMode ? 'bg-gray-600' : 'bg-gray-300'}
//                         `}
//                       >
//                         <span
//                           className={`
//                             inline-block h-4 w-4 transform rounded-full bg-white transition-transform
//                             ${componentVisibility[key] ? 'translate-x-6' : 'translate-x-1'}
//                           `}
//                         />
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Welcome Section */}
//             <div className="mb-6">
//               <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                 {activeMenuItem} Dashboard
//               </h1>
//               <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'} mt-1`}>
//                 Welcome back, Admin! Here's what's happening today.
//               </p>
//             </div>

//             {/* Important Section */}
//             {componentVisibility.importantSection && (
//               <div className="mb-6">
//                 <div className={`rounded-xl shadow-sm border overflow-hidden ${
//                   darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
//                 }`}>
//                   <div className="flex border-b overflow-x-auto">
//                     {['dates', 'numbers', 'announcements'].map((section) => (
//                       <button
//                         key={section}
//                         onClick={() => setShowImportantSection(section)}
//                         className={`flex-1 px-4 py-3 text-sm font-medium whitespace-nowrap min-w-[120px] ${
//                           showImportantSection === section
//                             ? darkMode
//                               ? 'text-blue-400 border-b-2 border-blue-400'
//                               : 'text-blue-600 border-b-2 border-blue-600'
//                             : darkMode
//                               ? 'text-gray-400 hover:text-gray-300'
//                               : 'text-gray-500 hover:text-gray-700'
//                         }`}
//                       >
//                         {section === 'dates' ? 'Important Dates' : 
//                          section === 'numbers' ? 'Important Numbers' : 'Announcements'}
//                       </button>
//                     ))}
//                   </div>

//                   <div className="p-4">
//                     {showImportantSection === 'dates' && (
//                       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//                         {IMPORTANT_DATES.map((item, index) => (
//                           <div key={index} className="flex items-center space-x-3">
//                             <div className={`w-2 h-2 rounded-full ${
//                               item.type === 'meeting' ? 'bg-purple-500' :
//                               item.type === 'payroll' ? 'bg-green-500' :
//                               item.type === 'holiday' ? 'bg-red-500' : 'bg-blue-500'
//                             }`} />
//                             <div>
//                               <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                                 {item.title}
//                               </p>
//                               <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
//                                 {item.date}
//                               </p>
//                             </div>
//                           </div>
//                         ))}
//                       </div>
//                     )}

//                     {showImportantSection === 'numbers' && (
//                       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//                         {IMPORTANT_NUMBERS.map((item, index) => (
//                           <div key={index}>
//                             <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
//                               {item.label}
//                             </p>
//                             <p className={`text-sm font-medium ${
//                               item.type === 'emergency' ? 'text-red-500' : darkMode ? 'text-blue-400' : 'text-blue-600'
//                             }`}>
//                               {item.number}
//                             </p>
//                           </div>
//                         ))}
//                       </div>
//                     )}

//                     {showImportantSection === 'announcements' && (
//                       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//                         {ANNOUNCEMENTS.map((item, index) => (
//                           <div key={index} className="flex items-start space-x-3">
//                             <div className={`w-2 h-2 mt-1.5 rounded-full ${
//                               item.priority === 'high' ? 'bg-red-500' :
//                               item.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
//                             }`} />
//                             <div>
//                               <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                                 {item.title}
//                               </p>
//                               <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
//                                 {item.date}
//                               </p>
//                             </div>
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Search and Filters */}
//             {componentVisibility.searchAndFilter && (
//               <div className="mb-6">
//                 <SearchAndFilter
//                   searchTerm={searchTerm}
//                   onSearchChange={setSearchTerm}
//                   selectedDepartment={selectedDepartment}
//                   onDepartmentChange={setSelectedDepartment}
//                   filters={filters}
//                   onFilterChange={updateFilter}
//                   onResetFilters={resetFilters}
//                   darkMode={darkMode}
//                 />
//               </div>
//             )}

//             {/* Stats Cards */}
//             {componentVisibility.statsCards && (
//               <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-4 mb-6">
//                 {attendanceStats.map((stat, index) => (
//                   <StatCard key={index} stat={stat} activeUsers={stats.activeUsers} darkMode={darkMode} />
//                 ))}
//               </div>
//             )}

//             {/* First Row - Charts */}
//             {componentVisibility.charts && (
//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//                 <div className={`p-4 rounded-xl shadow-sm border ${
//                   darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
//                 }`}>
//                   <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                     Last 7 Days Attendance
//                   </h2>
//                   <AttendanceChart data={last7DaysData} darkMode={darkMode} />
//                 </div>

//                 <div className={`p-4 rounded-xl shadow-sm border ${
//                   darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
//                 }`}>
//                   <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                     Department Distribution
//                   </h2>
//                   <DepartmentPieChart data={departmentData} darkMode={darkMode} />
//                 </div>
//               </div>
//             )}

//             {/* Second Row - Three Columns */}
//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
//               {/* Left Column - Recent Punches */}
//               {componentVisibility.recentPunches && (
//                 <RecentPunchesCard punches={recentPunches} darkMode={darkMode} />
//               )}

//               {/* Middle Column - Attendance Type */}
//               {/* {componentVisibility.charts && (
//                 <div className="space-y-6">
//                   <AttendanceTypeCard 
//                     data={attendanceTypeData} 
//                     totalEmployees={stats.totalEmployees} 
//                     darkMode={darkMode} 
//                   />
//                 </div>
//               )} */}
//        <div className={darkMode ? 'dark' : ''}>
//       <AttendanceDeviceCard 
//         employees={employees}
//         darkMode={darkMode}
//         onViewAllClick={() => console.log('View all clicked')}
//         onDeviceChange={(deviceId) => console.log('Device changed:', deviceId)}
//         refreshInterval={30000}
//       />
//     </div>
//               {/* Right Column - Combined Events Card */}
//               {componentVisibility.combinedEvents && (
//                 <CombinedEventsCard
//                   birthdays={birthdays}
//                   anniversaries={anniversaries}
//                   announcements={ANNOUNCEMENTS}
//                   darkMode={darkMode}
//                   autoRotateInterval={10000}
//                 />
//               )}
//             </div>

//             {/* Third Row - Performance Charts */}
//             {componentVisibility.performanceCharts && (
//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//                 <div className={`p-4 rounded-xl shadow-sm border ${
//                   darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
//                 }`}>
//                   <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                     Attendance Trend 2026
//                   </h2>
//                   <div className="w-full h-[500px]">
//                     <TrendComposedChart data={trendData} darkMode={darkMode} />
//                   </div>
//                 </div>

//                 <div className={`p-4 rounded-xl shadow-sm border ${
//                   darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
//                 }`}>
//                   <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                     Department Performance
//                   </h2>
//                   <PerformanceRadarChart data={deptPerformance} darkMode={darkMode} />
//                 </div>
//               </div>
//             )}

//             {/* Employee Table */}
//             {componentVisibility.employeeTable && (
//               <EmployeeTable
//                 employees={paginatedEmployees}
//                 currentPage={currentPage}
//                 totalPages={totalPages}
//                 onPageChange={setCurrentPage}
//                 totalItems={filteredEmployees.length}
//                 itemsPerPage={itemsPerPage}
//                 darkMode={darkMode}
//               />
//             )}
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AttendanceDashboard;



// import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
// import { 
//   Users, Clock, AlertCircle, CheckCircle, XCircle, 
//   Calendar, MapPin, Home, Bell, UserPlus,
//   Settings, Menu, Moon, Sun, ChevronLeft, ChevronRight,
//   LayoutDashboard, Clock3, CalendarDays, FileSpreadsheet, TrendingUp,
//   Briefcase, LogOut, HelpCircle, FileText, Shield, Eye, EyeOff,
//   ChevronDown, ChevronUp, Calendar as CalendarIcon, Phone, Megaphone
// } from 'lucide-react';
// import { useDashboard } from '../hooks/useDashboard';
// import StatCard from '../components/dashboard/StatCard';
// import AttendanceDeviceCard from '../components/cards/AttendanceDeviceCard';
// import FeatureToggle from '../components/dashboard/FeatureToggle';
// import SearchAndFilter from '../components/dashboard/SearchAndFilter';
// import EmployeeTable from '../components/dashboard/EmployeeTable';
// import AttendanceChart from '../components/charts/AttendanceChart';
// import DepartmentPieChart from '../components/charts/DepartmentPieChart';
// import PerformanceRadarChart from '../components/charts/PerformanceRadarChart';
// import TrendComposedChart from '../components/charts/TrendComposedChart';
// import RecentPunchesCard from '../components/cards/RecentPunchesCard';
// import CombinedEventsCard from '../components/cards/CombinedEventsCard';
// import logo from '../assets/logo.png'
// import { COLORS } from '../constants/index';
// import { generateEmployees } from '../utils/dataGenerator';

// // Constants - moved outside component to prevent recreation
// const MAIN_NAV_ITEMS = [
//   { name: 'Home', icon: Home, path: '/' },
//   { name: 'Employee', icon: Users, path: '/employees' },
//   { name: 'Attendance', icon: Clock3, path: '/attendance' },
//   { name: 'Leave', icon: CalendarDays, path: '/leave' },
//   { name: 'Payroll', icon: FileSpreadsheet, path: '/payroll' },
// ];

// const MANAGE_ITEMS = [
//   { name: 'Important Dates', icon: Calendar },
//   { name: 'Important Number', icon: Phone },
//   { name: 'Announcement', icon: Megaphone },
// ];

// const REPORT_ITEMS = [
//   { name: 'View Important Dates', icon: Calendar },
//   { name: 'Calendar', icon: CalendarIcon },
//   { name: 'Complete Session Calendar', icon: CalendarDays },
// ];

// const SIDEBAR_ITEMS = [
//   { name: 'Dashboard', icon: LayoutDashboard, hasDropdown: false },
//   { name: 'MANAGE', icon: Settings, hasDropdown: true, dropdownItems: MANAGE_ITEMS },
//   { name: 'REPORT', icon: TrendingUp, hasDropdown: true, dropdownItems: REPORT_ITEMS },
//   { name: 'Settings', icon: Settings, hasDropdown: false },
// ];

// const COMPONENT_VISIBILITY = {
//   statsCards: { name: 'Statistics Cards', default: true },
//   charts: { name: 'Charts', default: true },
//   recentPunches: { name: 'Recent Punches', default: true },
//   employeeTable: { name: 'Employee Table', default: true },
//   performanceCharts: { name: 'Performance Charts', default: true },
//   importantSection: { name: 'Important Section', default: true },
//   combinedEvents: { name: 'Combined Events', default: true },
//   searchAndFilter: { name: 'Search & Filter', default: true },
// };

// const IMPORTANT_DATES = [
//   { title: 'Board Meeting', date: 'Mar 15, 2026', type: 'meeting' },
//   { title: 'Salary Day', date: 'Apr 01, 2026', type: 'payroll' },
//   { title: 'Company Holiday', date: 'Apr 15, 2026', type: 'holiday' },
//   { title: 'Review Cycle', date: 'Apr 30, 2026', type: 'review' },
// ];

// const IMPORTANT_NUMBERS = [
//   { label: 'Emergency', number: '+91 12345 67890', type: 'emergency' },
//   { label: 'IT Support', number: '+91 98765 43210', type: 'it' },
//   { label: 'HR Helpline', number: '+91 11223 44556', type: 'hr' },
//   { label: 'Security', number: '+91 55667 88990', type: 'security' },
// ];

// const ANNOUNCEMENTS = [
//   { title: 'Office Closed on Holi', date: 'Mar 25, 2026', priority: 'high' },
//   { title: 'New HR Policy Update', date: 'Mar 20, 2026', priority: 'medium' },
//   { title: 'Team Building Event', date: 'Mar 28, 2026', priority: 'low' },
//   { title: 'System Maintenance', date: 'Mar 18, 2026', priority: 'high' },
// ];

// // Memoized components for better performance
// const MemoizedStatCard = React.memo(StatCard);
// const MemoizedAttendanceChart = React.memo(AttendanceChart);
// const MemoizedDepartmentPieChart = React.memo(DepartmentPieChart);
// const MemoizedRecentPunchesCard = React.memo(RecentPunchesCard);
// const MemoizedAttendanceDeviceCard = React.memo(AttendanceDeviceCard);
// const MemoizedCombinedEventsCard = React.memo(CombinedEventsCard);
// const MemoizedTrendComposedChart = React.memo(TrendComposedChart);
// const MemoizedPerformanceRadarChart = React.memo(PerformanceRadarChart);
// const MemoizedEmployeeTable = React.memo(EmployeeTable);
// const MemoizedSearchAndFilter = React.memo(SearchAndFilter);

// const AttendanceDashboard = () => {
//   // Use refs for values that don't need to trigger re-renders
//   const hoverTimeoutRef = useRef(null);
//   const mobileMenuTimeoutRef = useRef(null);
  
//   // Group related state together
//   const [uiState, setUiState] = useState({
//     sidebarCollapsed: false,
//     mobileSidebarOpen: false,
//     darkMode: false,
//     activeMenuItem: 'Home',
//     activeSidebarItem: 'Dashboard',
//     showImportantSection: 'dates',
//     showSettings: false,
//     isHovering: false
//   });
  
//   const [expandedDropdowns, setExpandedDropdowns] = useState({});
//   const [activeDropdownItem, setActiveDropdownItem] = useState(null);
//   const [employees] = useState(() => generateEmployees(100)); // Lazy initialization
  
//   const [componentVisibility, setComponentVisibility] = useState(() => 
//     Object.keys(COMPONENT_VISIBILITY).reduce((acc, key) => {
//       acc[key] = COMPONENT_VISIBILITY[key].default;
//       return acc;
//     }, {})
//   );

//   // Optimized sidebar hover effect with cleanup
//   useEffect(() => {
//     const { sidebarCollapsed, isHovering, mobileSidebarOpen } = uiState;
    
//     // Clear any existing timeout
//     if (hoverTimeoutRef.current) {
//       clearTimeout(hoverTimeoutRef.current);
//     }

//     if (sidebarCollapsed && isHovering && !mobileSidebarOpen) {
//       hoverTimeoutRef.current = setTimeout(() => {
//         setUiState(prev => ({ ...prev, sidebarCollapsed: false }));
//       }, 150); // Reduced from 200ms
//     } else if (!sidebarCollapsed && !isHovering && !mobileSidebarOpen) {
//       hoverTimeoutRef.current = setTimeout(() => {
//         setUiState(prev => ({ ...prev, sidebarCollapsed: true }));
//       }, 300); // Reduced from 500ms
//     }

//     return () => {
//       if (hoverTimeoutRef.current) {
//         clearTimeout(hoverTimeoutRef.current);
//       }
//     };
//   }, [uiState]);

//   // Handle window resize for mobile
//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth >= 1024 && uiState.mobileSidebarOpen) {
//         setUiState(prev => ({ ...prev, mobileSidebarOpen: false }));
//       }
//     };

//     window.addEventListener('resize', handleResize, { passive: true });
//     return () => window.removeEventListener('resize', handleResize);
//   }, [uiState.mobileSidebarOpen]);

//   const {
//     stats,
//     departmentData,
//     attendanceTypeData,
//     last7DaysData,
//     recentPunches,
//     birthdays,
//     anniversaries,
//     leaveRequests,
//     trendData,
//     deptPerformance,
//     loading,
//     searchTerm,
//     setSearchTerm,
//     selectedDepartment,
//     setSelectedDepartment,
//     currentPage,
//     setCurrentPage,
//     totalPages,
//     itemsPerPage,
//     filteredEmployees,
//     paginatedEmployees,
//     filters,
//     updateFilter,
//     resetFilters,
//     featureToggles,
//     toggleFeature
//   } = useDashboard(500);

//   // Memoize expensive computations
//   const attendanceStats = useMemo(() => [
//     { name: 'ACTIVE USER', value: stats.activeUsers, color: COLORS.primary, icon: Users },
//     { name: 'ON TIME', value: stats.todayAttendance.onTime, color: COLORS.success, icon: CheckCircle },
//     { name: 'LATE', value: stats.todayAttendance.late, color: COLORS.warning, icon: AlertCircle },
//     { name: 'ABSENT', value: stats.todayAttendance.absent, color: COLORS.danger, icon: XCircle },
//     { name: 'LEAVE', value: stats.todayAttendance.leave, color: COLORS.purple, icon: Calendar },
//     { name: 'TOUR', value: stats.todayAttendance.tour, color: COLORS.pink, icon: MapPin },
//     { name: 'HOLIDAY', value: stats.todayAttendance.holiday, color: COLORS.teal, icon: Clock },
//     { name: 'WEEKLY OFF', value: stats.todayAttendance.weeklyOff, color: COLORS.gray, icon: Home },
//   ], [stats]);

//   // Optimized handlers with useCallback
//   const toggleComponentVisibility = useCallback((key) => {
//     setComponentVisibility(prev => ({
//       ...prev,
//       [key]: !prev[key]
//     }));
//   }, []);

//   const toggleDropdown = useCallback((itemName) => {
//     if (uiState.sidebarCollapsed) return;
    
//     setExpandedDropdowns(prev => ({
//       ...prev,
//       [itemName]: !prev[itemName]
//     }));
//   }, [uiState.sidebarCollapsed]);

//   const handleSidebarItemClick = useCallback((itemName, dropdownItem = null) => {
//     if (dropdownItem) {
//       setActiveDropdownItem(dropdownItem);
//       if (dropdownItem === 'Important Dates') {
//         setUiState(prev => ({ ...prev, showImportantSection: 'dates' }));
//       } else if (dropdownItem === 'Important Number') {
//         setUiState(prev => ({ ...prev, showImportantSection: 'numbers' }));
//       } else if (dropdownItem === 'Announcement') {
//         setUiState(prev => ({ ...prev, showImportantSection: 'announcements' }));
//       }
//     } else {
//       setUiState(prev => ({ 
//         ...prev, 
//         activeSidebarItem: itemName,
//         showSettings: itemName === 'Settings' ? !prev.showSettings : false
//       }));
//     }
    
//     setUiState(prev => ({ ...prev, mobileSidebarOpen: false }));
//   }, []);

//   const handleMobileMenuToggle = useCallback(() => {
//     if (mobileMenuTimeoutRef.current) {
//       clearTimeout(mobileMenuTimeoutRef.current);
//     }
    
//     setUiState(prev => ({ ...prev, mobileSidebarOpen: !prev.mobileSidebarOpen }));
//   }, []);

//   const handleDarkModeToggle = useCallback(() => {
//     setUiState(prev => ({ ...prev, darkMode: !prev.darkMode }));
//   }, []);

//   const handleMouseEnter = useCallback(() => {
//     setUiState(prev => ({ ...prev, isHovering: true }));
//   }, []);

//   const handleMouseLeave = useCallback(() => {
//     setUiState(prev => ({ ...prev, isHovering: false }));
//   }, []);

//   // Memoized render functions
//   const renderSidebarItem = useCallback((item) => {
//     const isExpanded = expandedDropdowns[item.name];
//     const hasDropdown = item.hasDropdown && !uiState.sidebarCollapsed;
//     const isActive = uiState.activeSidebarItem === item.name && !hasDropdown;

//     return (
//       <div key={item.name}>
//         <button
//           onClick={() => {
//             if (hasDropdown) {
//               toggleDropdown(item.name);
//             } else {
//               handleSidebarItemClick(item.name);
//             }
//           }}
//           className={`
//             flex items-center w-full px-4 py-3 mb-1 mx-2 rounded-lg
//             transition-colors duration-150 relative group cursor-pointer
//             ${!uiState.sidebarCollapsed ? 'justify-between' : 'justify-center'}
//             ${isActive
//               ? uiState.darkMode 
//                 ? 'bg-blue-600 text-white' 
//                 : 'bg-blue-50 text-blue-600'
//               : uiState.darkMode
//                 ? 'text-gray-300 hover:bg-gray-700'
//                 : 'text-gray-600 hover:bg-gray-100'
//             }
//             ${hasDropdown ? 'font-semibold' : ''}
//             ${item.name === 'MANAGE' || item.name === 'REPORT' ? 'text-sm uppercase tracking-wider mt-4' : ''}
//           `}
//         >
//           <div className="flex items-center">
//             <item.icon className={`w-5 h-5 flex-shrink-0 ${!uiState.sidebarCollapsed ? 'mr-3' : ''}`} />
//             {!uiState.sidebarCollapsed && (
//               <span className="text-sm font-medium truncate">{item.name}</span>
//             )}
//           </div>
          
//           {hasDropdown && !uiState.sidebarCollapsed && (
//             <span className="ml-2">
//               {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
//             </span>
//           )}

//           {uiState.sidebarCollapsed && (
//             <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none">
//               {item.name}
//             </div>
//           )}
//         </button>

//         {hasDropdown && isExpanded && !uiState.sidebarCollapsed && (
//           <div className="ml-8 mt-1 mb-2 space-y-1">
//             {item.dropdownItems.map((dropdownItem, idx) => (
//               <button
//                 key={idx}
//                 onClick={() => handleSidebarItemClick(item.name, dropdownItem.name)}
//                 className={`
//                   flex items-center w-full px-4 py-2 rounded-lg text-sm
//                   transition-colors duration-150 group cursor-pointer
//                   ${activeDropdownItem === dropdownItem.name
//                     ? uiState.darkMode
//                       ? 'bg-blue-600 text-white'
//                       : 'bg-blue-50 text-blue-600'
//                     : uiState.darkMode
//                       ? 'text-gray-400 hover:bg-gray-700 hover:text-gray-200'
//                       : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
//                   }
//                 `}
//               >
//                 <dropdownItem.icon className="w-4 h-4 mr-3 flex-shrink-0" />
//                 <span className="truncate">{dropdownItem.name}</span>
//               </button>
//             ))}
//           </div>
//         )}
//       </div>
//     );
//   }, [expandedDropdowns, uiState.sidebarCollapsed, uiState.darkMode, uiState.activeSidebarItem, activeDropdownItem, toggleDropdown, handleSidebarItemClick]);

//   if (loading) {
//     return (
//       <div className={`min-h-screen flex items-center justify-center ${uiState.darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
//           <p className={`mt-4 ${uiState.darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Loading dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={`min-h-screen ${uiState.darkMode ? 'bg-gray-900' : 'bg-gray-50'} flex`}>
//       {/* Mobile Sidebar Overlay with hardware acceleration */}
//       {uiState.mobileSidebarOpen && (
//         <div 
//           className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden will-change-transform"
//           onClick={() => setUiState(prev => ({ ...prev, mobileSidebarOpen: false }))}
//         />
//       )}

//       {/* Sidebar with hardware acceleration */}
//       <aside 
//         className={`
//           fixed lg:static inset-y-0 left-0 z-50
//           transform transition-transform duration-200 ease-out will-change-transform
//           ${uiState.sidebarCollapsed ? 'w-20' : 'w-64'}
//           ${uiState.mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
//           ${uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}
//           border-r shadow-lg flex flex-col
//           overflow-y-auto
//         `}
//         onMouseEnter={handleMouseEnter}
//         onMouseLeave={handleMouseLeave}
//         style={{ height: '100vh' }}
//       >
//         {/* Sidebar Header with Logo */}
//         <div className={`p-4 border-b ${uiState.darkMode ? 'border-gray-700' : 'border-gray-200'} flex-shrink-0`}>
//           <div className="flex items-center justify-between">
//             {!uiState.sidebarCollapsed ? (
//               <div className="flex items-center space-x-3">
//                 <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
//                   <img 
//                     src={logo} 
//                     alt="Pezzi Softech Logo"
//                     className="w-full h-full object-contain"
//                     loading="eager"
//                   />
//                 </div>
//                 <div>
//                   <span className={`font-semibold text-lg block truncate ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                     Softech India LLP
//                   </span>
//                 </div>
//               </div>
//             ) : (
//               <div className="w-10 h-10 rounded-lg overflow-hidden mx-auto">
//                 <img 
//                   src={logo} 
//                   alt="Pezzi Softech"
//                   className="w-full h-full object-contain"
//                   loading="eager"
//                 />
//               </div>
//             )}
//             <button
//               onClick={() => setUiState(prev => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }))}
//               className={`hidden lg:block p-1 rounded-lg flex-shrink-0 ${
//                 uiState.darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'
//               }`}
//             >
//               {uiState.sidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
//             </button>
//           </div>
//         </div>

//         {/* Sidebar Navigation Items */}
//         <nav className="flex-1 py-4">
//           {SIDEBAR_ITEMS.map(renderSidebarItem)}
//         </nav>

//         {/* Logout Button at Bottom */}
//         <div className={`p-4 border-t ${uiState.darkMode ? 'border-gray-700' : 'border-gray-200'} flex-shrink-0`}>
//           <button
//             className={`
//               flex items-center w-full px-4 py-2 rounded-lg
//               transition-colors duration-150
//               ${!uiState.sidebarCollapsed ? 'justify-start' : 'justify-center'}
//               ${uiState.darkMode ? 'text-gray-400 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-100'}
//             `}
//           >
//             <LogOut className={`w-5 h-5 ${!uiState.sidebarCollapsed ? 'mr-3' : ''}`} />
//             {!uiState.sidebarCollapsed && <span className="text-sm font-medium">Logout</span>}
//           </button>
//         </div>
//       </aside>

//       {/* Main Content Area */}
//       <div className="flex-1 flex flex-col h-screen overflow-hidden">
//         {/* Header with Main Navigation */}
//         <header className={`
//           sticky top-0 z-30 shadow-sm flex-shrink-0
//           ${uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}
//           border-b
//         `}>
//           <div className="px-4 sm:px-6 lg:px-8 py-2">
//             <div className="flex items-center justify-between">
//               {/* Mobile menu button */}
//               <button
//                 onClick={handleMobileMenuToggle}
//                 className="lg:hidden p-2 rounded-lg active:bg-gray-100 dark:active:bg-gray-700"
//               >
//                 <Menu className={`w-5 h-5 ${uiState.darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
//               </button>

//               {/* Main Navigation Items */}
//               <nav className="hidden lg:flex items-center space-x-1">
//                 {MAIN_NAV_ITEMS.map((item) => (
//                   <button
//                     key={item.name}
//                     onClick={() => setUiState(prev => ({ ...prev, activeMenuItem: item.name }))}
//                     className={`
//                       flex items-center px-4 py-2 rounded-lg text-sm font-medium
//                       transition-colors duration-150
//                       ${uiState.activeMenuItem === item.name
//                         ? uiState.darkMode
//                           ? 'bg-blue-600 text-white'
//                           : 'bg-blue-50 text-blue-600'
//                         : uiState.darkMode
//                           ? 'text-gray-300 hover:bg-gray-700'
//                           : 'text-gray-600 hover:bg-gray-100'
//                       }
//                     `}
//                   >
//                     <item.icon className="w-4 h-4 mr-2" />
//                     {item.name}
//                   </button>
//                 ))}
//               </nav>

//               {/* Right Section */}
//               <div className="flex items-center space-x-3">
//                 {/* Dark Mode Toggle */}
//                 <button
//                   onClick={handleDarkModeToggle}
//                   className={`p-2 rounded-lg transition-colors duration-150 ${
//                     uiState.darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
//                   }`}
//                 >
//                   {uiState.darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
//                 </button>

//                 {/* Notification */}
//                 <button className={`relative p-2 rounded-lg transition-colors duration-150 ${
//                   uiState.darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
//                 }`}>
//                   <Bell className="w-5 h-5" />
//                   <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">3</span>
//                 </button>

//                 {/* User Profile */}
//                 <div className="flex items-center space-x-3">
//                   <div className="text-right hidden sm:block">
//                     <p className={`text-sm font-medium ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                       Admin User
//                     </p>
//                     <p className={`text-xs ${uiState.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
//                       admin@pezzi.com
//                     </p>
//                   </div>
//                   <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
//                     <span className="text-white font-semibold">A</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Main Content - Scrollable Area */}
//         <main className={`
//           flex-1 overflow-y-auto
//           ${uiState.darkMode ? 'bg-gray-900' : 'bg-gray-50'}
//         `}>
//           <div className="px-4 sm:px-6 lg:px-8 py-6">
//             {/* Settings Panel */}
//             {uiState.showSettings && (
//               <div className={`mb-6 p-4 rounded-xl border ${
//                 uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
//               }`}>
//                 <h2 className={`text-lg font-semibold mb-4 ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                   Component Visibility Settings
//                 </h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                   {Object.entries(COMPONENT_VISIBILITY).map(([key, { name }]) => (
//                     <div key={key} className="flex items-center justify-between p-3 border rounded-lg">
//                       <span className={`text-sm ${uiState.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
//                         {name}
//                       </span>
//                       <button
//                         onClick={() => toggleComponentVisibility(key)}
//                         className={`
//                           relative inline-flex h-6 w-11 items-center rounded-full
//                           transition-colors focus:outline-none
//                           ${componentVisibility[key] ? 'bg-blue-600' : uiState.darkMode ? 'bg-gray-600' : 'bg-gray-300'}
//                         `}
//                       >
//                         <span
//                           className={`
//                             inline-block h-4 w-4 transform rounded-full bg-white transition-transform
//                             ${componentVisibility[key] ? 'translate-x-6' : 'translate-x-1'}
//                           `}
//                         />
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Welcome Section */}
//             <div className="mb-6">
//               <h1 className={`text-2xl font-bold ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                 {uiState.activeMenuItem} Dashboard
//               </h1>
//               <p className={`text-sm ${uiState.darkMode ? 'text-gray-400' : 'text-gray-500'} mt-1`}>
//                 Welcome back, Admin! Here's what's happening today.
//               </p>
//             </div>

           
           
//             {componentVisibility.searchAndFilter && (
//               <div className="mb-6">
//                 <MemoizedSearchAndFilter
//                   searchTerm={searchTerm}
//                   onSearchChange={setSearchTerm}
//                   selectedDepartment={selectedDepartment}
//                   onDepartmentChange={setSelectedDepartment}
//                   filters={filters}
//                   onFilterChange={updateFilter}
//                   onResetFilters={resetFilters}
//                   darkMode={uiState.darkMode}
//                 />
//               </div>
//             )} 

//             {/* Stats Cards */}
//             {componentVisibility.statsCards && (
//               <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-4 mb-6">
//                 {attendanceStats.map((stat, index) => (
//                   <MemoizedStatCard 
//                     key={index} 
//                     stat={stat} 
//                     activeUsers={stats.activeUsers} 
//                     darkMode={uiState.darkMode} 
//                   />
//                 ))}
//               </div>
//             )}

//             {/* First Row - Charts */}
//             {componentVisibility.charts && (
//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//                 <div className={`p-4 rounded-xl shadow-sm border ${
//                   uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
//                 }`}>
//                   <h2 className={`text-lg font-semibold mb-4 ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                     Last 7 Days Attendance
//                   </h2>
//                   <MemoizedAttendanceChart data={last7DaysData} darkMode={uiState.darkMode} />
//                 </div>

//                 <div className={`p-4 rounded-xl shadow-sm border ${
//                   uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
//                 }`}>
//                   <h2 className={`text-lg font-semibold mb-4 ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                     Department Distribution
//                   </h2>
//                   <MemoizedDepartmentPieChart data={departmentData} darkMode={uiState.darkMode} />
//                 </div>
//               </div>
//             )}

//             {/* Second Row - Three Columns */}
//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
//               {/* Left Column - Recent Punches */}
//               {componentVisibility.recentPunches && (
//                 <MemoizedRecentPunchesCard punches={recentPunches} darkMode={uiState.darkMode} />
//               )}

//               {/* Middle Column - Attendance Device */}
//               <div className={uiState.darkMode ? 'dark' : ''}>
//                 <MemoizedAttendanceDeviceCard 
//                   employees={employees}
//                   darkMode={uiState.darkMode}
//                   onViewAllClick={() => console.log('View all clicked')}
//                   onDeviceChange={(deviceId) => console.log('Device changed:', deviceId)}
//                   refreshInterval={30000}
//                 />
//               </div>

//               {/* Right Column - Combined Events Card */}
//               {componentVisibility.combinedEvents && (
//                 <MemoizedCombinedEventsCard
//                   birthdays={birthdays}
//                   anniversaries={anniversaries}
//                   announcements={ANNOUNCEMENTS}
//                   darkMode={uiState.darkMode}
//                   autoRotateInterval={10000}
//                 />
//               )}
//             </div>

//             {/* Third Row - Performance Charts */}
//             {componentVisibility.performanceCharts && (
//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//                 <div className={`p-4 rounded-xl shadow-sm border ${
//                   uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
//                 }`}>
//                   <h2 className={`text-lg font-semibold mb-4 ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                     Attendance Trend 2026
//                   </h2>
//                   <div className="w-full h-[500px]">
//                     <MemoizedTrendComposedChart data={trendData} darkMode={uiState.darkMode} />
//                   </div>
//                 </div>

//                 <div className={`p-4 rounded-xl shadow-sm border ${
//                   uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
//                 }`}>
//                   <h2 className={`text-lg font-semibold mb-4 ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                     Department Performance
//                   </h2>
//                   <MemoizedPerformanceRadarChart data={deptPerformance} darkMode={uiState.darkMode} />
//                 </div>
//               </div>
//             )}

//             {/* Employee Table */}
//             {componentVisibility.employeeTable && (
//               <MemoizedEmployeeTable
//                 employees={paginatedEmployees}
//                 currentPage={currentPage}
//                 totalPages={totalPages}
//                 onPageChange={setCurrentPage}
//                 totalItems={filteredEmployees.length}
//                 itemsPerPage={itemsPerPage}
//                 darkMode={uiState.darkMode}
//               />
//             )}
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AttendanceDashboard;

// import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
// import { 
//   Users, Clock, AlertCircle, CheckCircle, XCircle, 
//   Calendar, MapPin, Home, Bell, UserPlus,
//   Settings, Menu, Moon, Sun, ChevronLeft, ChevronRight,
//   LayoutDashboard, Clock3, CalendarDays, FileSpreadsheet, TrendingUp,
//   Briefcase, LogOut, HelpCircle, FileText, Shield, Eye, EyeOff,
//   ChevronDown, ChevronUp, Calendar as CalendarIcon, Phone, Megaphone
// } from 'lucide-react';
// import { useDashboard } from '../hooks/useDashboard';
// import StatCard from '../components/dashboard/StatCard';
// import AttendanceDeviceCard from '../components/cards/AttendanceDeviceCard';
// import FeatureToggle from '../components/dashboard/FeatureToggle';
// import SearchAndFilter from '../components/dashboard/SearchAndFilter';
// import EmployeeTable from '../components/dashboard/EmployeeTable';
// import AttendanceChart from '../components/charts/AttendanceChart';
// import DepartmentPieChart from '../components/charts/DepartmentPieChart';
// import PerformanceRadarChart from '../components/charts/PerformanceRadarChart';
// import TrendComposedChart from '../components/charts/TrendComposedChart';
// import RecentPunchesCard from '../components/cards/RecentPunchesCard';
// import CombinedEventsCard from '../components/cards/CombinedEventsCard';
// import logo from '../assets/logo.png'
// import { COLORS } from '../constants/index';
// import { generateEmployees } from '../utils/dataGenerator';

// // Constants - moved outside component to prevent recreation
// const MAIN_NAV_ITEMS = [
//   { name: 'Home', icon: Home, path: '/' },
//   { name: 'Employee', icon: Users, path: '/employees' },
//   { name: 'Attendance', icon: Clock3, path: '/attendance' },
//   { name: 'Leave', icon: CalendarDays, path: '/leave' },
//   { name: 'Payroll', icon: FileSpreadsheet, path: '/payroll' },
// ];

// const MANAGE_ITEMS = [
//   { name: 'Important Dates', icon: Calendar },
//   { name: 'Important Number', icon: Phone },
//   { name: 'Announcement', icon: Megaphone },
// ];

// const REPORT_ITEMS = [
//   { name: 'View Important Dates', icon: Calendar },
//   { name: 'Calendar', icon: CalendarIcon },
//   { name: 'Complete Session Calendar', icon: CalendarDays },
// ];

// const SIDEBAR_ITEMS = [
//   { name: 'Dashboard', icon: LayoutDashboard, hasDropdown: false },
//   { name: 'MANAGE', icon: Settings, hasDropdown: true, dropdownItems: MANAGE_ITEMS },
//   { name: 'REPORT', icon: TrendingUp, hasDropdown: true, dropdownItems: REPORT_ITEMS },
//   { name: 'Settings', icon: Settings, hasDropdown: false },
// ];

// const COMPONENT_VISIBILITY = {
//   statsCards: { name: 'Statistics Cards', default: true },
//   charts: { name: 'Charts', default: true },
//   recentPunches: { name: 'Recent Punches', default: true },
//   employeeTable: { name: 'Employee Table', default: true },
//   performanceCharts: { name: 'Performance Charts', default: true },
//   importantSection: { name: 'Important Section', default: true },
//   combinedEvents: { name: 'Combined Events', default: true },
//   searchAndFilter: { name: 'Search & Filter', default: true },
// };

// const IMPORTANT_DATES = [
//   { title: 'Board Meeting', date: 'Mar 15, 2026', type: 'meeting' },
//   { title: 'Salary Day', date: 'Apr 01, 2026', type: 'payroll' },
//   { title: 'Company Holiday', date: 'Apr 15, 2026', type: 'holiday' },
//   { title: 'Review Cycle', date: 'Apr 30, 2026', type: 'review' },
// ];

// const IMPORTANT_NUMBERS = [
//   { label: 'Emergency', number: '+91 12345 67890', type: 'emergency' },
//   { label: 'IT Support', number: '+91 98765 43210', type: 'it' },
//   { label: 'HR Helpline', number: '+91 11223 44556', type: 'hr' },
//   { label: 'Security', number: '+91 55667 88990', type: 'security' },
// ];

// const ANNOUNCEMENTS = [
//   { title: 'Office Closed on Holi', date: 'Mar 25, 2026', priority: 'high' },
//   { title: 'New HR Policy Update', date: 'Mar 20, 2026', priority: 'medium' },
//   { title: 'Team Building Event', date: 'Mar 28, 2026', priority: 'low' },
//   { title: 'System Maintenance', date: 'Mar 18, 2026', priority: 'high' },
// ];

// // Memoized components for better performance
// const MemoizedStatCard = React.memo(StatCard);
// const MemoizedAttendanceChart = React.memo(AttendanceChart);
// const MemoizedDepartmentPieChart = React.memo(DepartmentPieChart);
// const MemoizedRecentPunchesCard = React.memo(RecentPunchesCard);
// const MemoizedAttendanceDeviceCard = React.memo(AttendanceDeviceCard);
// const MemoizedCombinedEventsCard = React.memo(CombinedEventsCard);
// const MemoizedTrendComposedChart = React.memo(TrendComposedChart);
// const MemoizedPerformanceRadarChart = React.memo(PerformanceRadarChart);
// const MemoizedEmployeeTable = React.memo(EmployeeTable);
// const MemoizedSearchAndFilter = React.memo(SearchAndFilter);

// const AttendanceDashboard = () => {
//   // Use refs for values that don't need to trigger re-renders
//   const hoverTimeoutRef = useRef(null);
//   const mobileMenuTimeoutRef = useRef(null);
  
//   // Group related state together
//   const [uiState, setUiState] = useState({
//     sidebarCollapsed: false,
//     mobileSidebarOpen: false,
//     darkMode: false,
//     activeMenuItem: 'Home',
//     activeSidebarItem: 'Dashboard',
//     showImportantSection: 'dates',
//     showSettings: false,
//     isHovering: false
//   });
  
//   const [expandedDropdowns, setExpandedDropdowns] = useState({});
//   const [activeDropdownItem, setActiveDropdownItem] = useState(null);
//   const [employees] = useState(() => generateEmployees(100)); // Lazy initialization
  
//   const [componentVisibility, setComponentVisibility] = useState(() => 
//     Object.keys(COMPONENT_VISIBILITY).reduce((acc, key) => {
//       acc[key] = COMPONENT_VISIBILITY[key].default;
//       return acc;
//     }, {})
//   );

//   // Check if device is mobile
//   const [isMobile, setIsMobile] = useState(false);
  
//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 1024);
//     };
    
//     checkMobile();
//     window.addEventListener('resize', checkMobile, { passive: true });
//     return () => window.removeEventListener('resize', checkMobile);
//   }, []);

//   // Optimized sidebar hover effect - only on desktop
//   useEffect(() => {
//     // Don't apply hover effects on mobile
//     if (isMobile) return;
    
//     const { sidebarCollapsed, isHovering, mobileSidebarOpen } = uiState;
    
//     // Clear any existing timeout
//     if (hoverTimeoutRef.current) {
//       clearTimeout(hoverTimeoutRef.current);
//     }

//     if (sidebarCollapsed && isHovering && !mobileSidebarOpen) {
//       hoverTimeoutRef.current = setTimeout(() => {
//         setUiState(prev => ({ ...prev, sidebarCollapsed: false }));
//       }, 150);
//     } else if (!sidebarCollapsed && !isHovering && !mobileSidebarOpen) {
//       hoverTimeoutRef.current = setTimeout(() => {
//         setUiState(prev => ({ ...prev, sidebarCollapsed: true }));
//       }, 300);
//     }

//     return () => {
//       if (hoverTimeoutRef.current) {
//         clearTimeout(hoverTimeoutRef.current);
//       }
//     };
//   }, [uiState.sidebarCollapsed, uiState.isHovering, uiState.mobileSidebarOpen, isMobile]);

//   // Handle window resize for mobile
//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth >= 1024 && uiState.mobileSidebarOpen) {
//         setUiState(prev => ({ ...prev, mobileSidebarOpen: false }));
//       }
//     };

//     window.addEventListener('resize', handleResize, { passive: true });
//     return () => window.removeEventListener('resize', handleResize);
//   }, [uiState.mobileSidebarOpen]);

//   const {
//     stats,
//     departmentData,
//     attendanceTypeData,
//     last7DaysData,
//     recentPunches,
//     birthdays,
//     anniversaries,
//     leaveRequests,
//     trendData,
//     deptPerformance,
//     loading,
//     searchTerm,
//     setSearchTerm,
//     selectedDepartment,
//     setSelectedDepartment,
//     currentPage,
//     setCurrentPage,
//     totalPages,
//     itemsPerPage,
//     filteredEmployees,
//     paginatedEmployees,
//     filters,
//     updateFilter,
//     resetFilters,
//     featureToggles,
//     toggleFeature
//   } = useDashboard(500);

//   // Memoize expensive computations
//   const attendanceStats = useMemo(() => [
//     { name: 'ACTIVE USER', value: stats.activeUsers, color: COLORS.primary, icon: Users },
//     { name: 'ON TIME', value: stats.todayAttendance.onTime, color: COLORS.success, icon: CheckCircle },
//     { name: 'LATE', value: stats.todayAttendance.late, color: COLORS.warning, icon: AlertCircle },
//     { name: 'ABSENT', value: stats.todayAttendance.absent, color: COLORS.danger, icon: XCircle },
//     { name: 'LEAVE', value: stats.todayAttendance.leave, color: COLORS.purple, icon: Calendar },
//     { name: 'TOUR', value: stats.todayAttendance.tour, color: COLORS.pink, icon: MapPin },
//     { name: 'HOLIDAY', value: stats.todayAttendance.holiday, color: COLORS.teal, icon: Clock },
//     { name: 'WEEKLY OFF', value: stats.todayAttendance.weeklyOff, color: COLORS.gray, icon: Home },
//   ], [stats]);

//   // Optimized handlers with useCallback
//   const toggleComponentVisibility = useCallback((key) => {
//     setComponentVisibility(prev => ({
//       ...prev,
//       [key]: !prev[key]
//     }));
//   }, []);

//   const toggleDropdown = useCallback((itemName) => {
//     // On mobile, don't collapse sidebar
//     if (!isMobile && uiState.sidebarCollapsed) return;
    
//     setExpandedDropdowns(prev => ({
//       ...prev,
//       [itemName]: !prev[itemName]
//     }));
//   }, [uiState.sidebarCollapsed, isMobile]);

//   const handleSidebarItemClick = useCallback((itemName, dropdownItem = null) => {
//     if (dropdownItem) {
//       setActiveDropdownItem(dropdownItem);
//       if (dropdownItem === 'Important Dates') {
//         setUiState(prev => ({ ...prev, showImportantSection: 'dates' }));
//       } else if (dropdownItem === 'Important Number') {
//         setUiState(prev => ({ ...prev, showImportantSection: 'numbers' }));
//       } else if (dropdownItem === 'Announcement') {
//         setUiState(prev => ({ ...prev, showImportantSection: 'announcements' }));
//       }
//     } else {
//       setUiState(prev => ({ 
//         ...prev, 
//         activeSidebarItem: itemName,
//         showSettings: itemName === 'Settings' ? !prev.showSettings : false
//       }));
//     }
    
//     // Close mobile sidebar after clicking
//     if (isMobile) {
//       setUiState(prev => ({ ...prev, mobileSidebarOpen: false }));
//     }
//   }, [isMobile]);

//   const handleMobileMenuToggle = useCallback(() => {
//     if (mobileMenuTimeoutRef.current) {
//       clearTimeout(mobileMenuTimeoutRef.current);
//     }
    
//     setUiState(prev => ({ ...prev, mobileSidebarOpen: !prev.mobileSidebarOpen }));
    
//     // Reset sidebar collapsed state on mobile when opening
//     if (!uiState.mobileSidebarOpen && isMobile) {
//       setUiState(prev => ({ ...prev, sidebarCollapsed: false }));
//     }
//   }, [uiState.mobileSidebarOpen, isMobile]);

//   const handleDarkModeToggle = useCallback(() => {
//     setUiState(prev => ({ ...prev, darkMode: !prev.darkMode }));
//   }, []);

//   const handleMouseEnter = useCallback(() => {
//     // Only apply hover effects on desktop
//     if (!isMobile) {
//       setUiState(prev => ({ ...prev, isHovering: true }));
//     }
//   }, [isMobile]);

//   const handleMouseLeave = useCallback(() => {
//     // Only apply hover effects on desktop
//     if (!isMobile) {
//       setUiState(prev => ({ ...prev, isHovering: false }));
//     }
//   }, [isMobile]);

//   // Memoized render functions
//   const renderSidebarItem = useCallback((item) => {
//     const isExpanded = expandedDropdowns[item.name];
//     const hasDropdown = item.hasDropdown;
//     // On mobile, always show full content
//     const shouldShowFull = isMobile || !uiState.sidebarCollapsed;
//     const isActive = uiState.activeSidebarItem === item.name && !hasDropdown;

//     return (
//       <div key={item.name}>
//         <button
//           onClick={() => {
//             if (hasDropdown) {
//               toggleDropdown(item.name);
//             } else {
//               handleSidebarItemClick(item.name);
//             }
//           }}
//           className={`
//             flex items-center w-full px-4 py-3 mb-1 mx-2 rounded-lg
//             transition-colors duration-150 relative group cursor-pointer
//             ${shouldShowFull ? 'justify-between' : 'justify-center'}
//             ${isActive
//               ? uiState.darkMode 
//                 ? 'bg-blue-600 text-white' 
//                 : 'bg-blue-50 text-blue-600'
//               : uiState.darkMode
//                 ? 'text-gray-300 hover:bg-gray-700'
//                 : 'text-gray-600 hover:bg-gray-100'
//             }
//             ${hasDropdown ? 'font-semibold' : ''}
//             ${item.name === 'MANAGE' || item.name === 'REPORT' ? 'text-sm uppercase tracking-wider mt-4' : ''}
//           `}
//         >
//           <div className="flex items-center">
//             <item.icon className={`w-5 h-5 flex-shrink-0 ${shouldShowFull ? 'mr-3' : ''}`} />
//             {shouldShowFull && (
//               <span className="text-sm font-medium truncate">{item.name}</span>
//             )}
//           </div>
          
//           {hasDropdown && shouldShowFull && (
//             <span className="ml-2">
//               {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
//             </span>
//           )}

//           {/* Tooltip - only show on desktop when collapsed */}
//           {!isMobile && uiState.sidebarCollapsed && !shouldShowFull && (
//             <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none">
//               {item.name}
//             </div>
//           )}
//         </button>

//         {/* Dropdown Items */}
//         {hasDropdown && isExpanded && shouldShowFull && (
//           <div className="ml-8 mt-1 mb-2 space-y-1">
//             {item.dropdownItems.map((dropdownItem, idx) => (
//               <button
//                 key={idx}
//                 onClick={() => handleSidebarItemClick(item.name, dropdownItem.name)}
//                 className={`
//                   flex items-center w-full px-4 py-2 rounded-lg text-sm
//                   transition-colors duration-150 group cursor-pointer
//                   ${activeDropdownItem === dropdownItem.name
//                     ? uiState.darkMode
//                       ? 'bg-blue-600 text-white'
//                       : 'bg-blue-50 text-blue-600'
//                     : uiState.darkMode
//                       ? 'text-gray-400 hover:bg-gray-700 hover:text-gray-200'
//                       : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
//                   }
//                 `}
//               >
//                 <dropdownItem.icon className="w-4 h-4 mr-3 flex-shrink-0" />
//                 <span className="truncate">{dropdownItem.name}</span>
//               </button>
//             ))}
//           </div>
//         )}
//       </div>
//     );
//   }, [expandedDropdowns, uiState.sidebarCollapsed, uiState.darkMode, uiState.activeSidebarItem, activeDropdownItem, isMobile, toggleDropdown, handleSidebarItemClick]);

//   if (loading) {
//     return (
//       <div className={`min-h-screen flex items-center justify-center ${uiState.darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
//           <p className={`mt-4 ${uiState.darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Loading dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={`min-h-screen ${uiState.darkMode ? 'bg-gray-900' : 'bg-gray-50'} flex`}>
//       {/* Mobile Sidebar Overlay with hardware acceleration */}
//       {uiState.mobileSidebarOpen && (
//         <div 
//           className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden will-change-transform"
//           onClick={() => setUiState(prev => ({ ...prev, mobileSidebarOpen: false }))}
//         />
//       )}

//       {/* Sidebar with hardware acceleration */}
//       <aside 
//         className={`
//           fixed lg:static inset-y-0 left-0 z-50
//           transform transition-transform duration-200 ease-out will-change-transform
//           ${!isMobile && uiState.sidebarCollapsed ? 'w-20' : 'w-64'}
//           ${uiState.mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
//           ${uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}
//           border-r shadow-lg flex flex-col
//           overflow-y-auto
//         `}
//         onMouseEnter={handleMouseEnter}
//         onMouseLeave={handleMouseLeave}
//         style={{ height: '100vh' }}
//       >
//         {/* Sidebar Header with Logo */}
//         <div className={`p-4 border-b ${uiState.darkMode ? 'border-gray-700' : 'border-gray-200'} flex-shrink-0`}>
//           <div className="flex items-center justify-between">
//             {(!isMobile && uiState.sidebarCollapsed) ? (
//               <div className="w-10 h-10 rounded-lg overflow-hidden mx-auto">
//                 <img 
//                   src={logo} 
//                   alt="Pezzi Softech"
//                   className="w-full h-full object-contain"
//                   loading="eager"
//                 />
//               </div>
//             ) : (
//               <div className="flex items-center space-x-3">
//                 <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
//                   <img 
//                     src={logo} 
//                     alt="Pezzi Softech Logo"
//                     className="w-full h-full object-contain"
//                     loading="eager"
//                   />
//                 </div>
//                 <div>
//                   <span className={`font-semibold text-lg block truncate ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                     Softech India LLP
//                   </span>
//                 </div>
//               </div>
//             )}
//             {/* Only show collapse button on desktop */}
//             {!isMobile && (
//               <button
//                 onClick={() => setUiState(prev => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }))}
//                 className={`hidden lg:block p-1 rounded-lg flex-shrink-0 ${
//                   uiState.darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'
//                 }`}
//               >
//                 {uiState.sidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
//               </button>
//             )}
//           </div>
//         </div>

//         {/* Sidebar Navigation Items */}
//         <nav className="flex-1 py-4">
//           {SIDEBAR_ITEMS.map(renderSidebarItem)}
//         </nav>

//         {/* Logout Button at Bottom */}
//         <div className={`p-4 border-t ${uiState.darkMode ? 'border-gray-700' : 'border-gray-200'} flex-shrink-0`}>
//           <button
//             className={`
//               flex items-center w-full px-4 py-2 rounded-lg
//               transition-colors duration-150
//               ${(!isMobile && uiState.sidebarCollapsed) ? 'justify-center' : 'justify-start'}
//               ${uiState.darkMode ? 'text-gray-400 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-100'}
//             `}
//           >
//             <LogOut className={`w-5 h-5 ${(!isMobile && uiState.sidebarCollapsed) ? '' : 'mr-3'}`} />
//             {(!isMobile && uiState.sidebarCollapsed) ? null : <span className="text-sm font-medium">Logout</span>}
//           </button>
//         </div>
//       </aside>

//       {/* Rest of the component remains the same... */}
//       {/* Main Content Area */}
//       <div className="flex-1 flex flex-col h-screen overflow-hidden">
//         {/* Header with Main Navigation */}
//         <header className={`
//           sticky top-0 z-30 shadow-sm flex-shrink-0
//           ${uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}
//           border-b
//         `}>
//           <div className="px-4 sm:px-6 lg:px-8 py-2">
//             <div className="flex items-center justify-between">
//               {/* Mobile menu button */}
//               <button
//                 onClick={handleMobileMenuToggle}
//                 className="lg:hidden p-2 rounded-lg active:bg-gray-100 dark:active:bg-gray-700"
//               >
//                 <Menu className={`w-5 h-5 ${uiState.darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
//               </button>

//               {/* Main Navigation Items */}
//               <nav className="hidden lg:flex items-center space-x-1">
//                 {MAIN_NAV_ITEMS.map((item) => (
//                   <button
//                     key={item.name}
//                     onClick={() => setUiState(prev => ({ ...prev, activeMenuItem: item.name }))}
//                     className={`
//                       flex items-center px-4 py-2 rounded-lg text-sm font-medium
//                       transition-colors duration-150
//                       ${uiState.activeMenuItem === item.name
//                         ? uiState.darkMode
//                           ? 'bg-blue-600 text-white'
//                           : 'bg-blue-50 text-blue-600'
//                         : uiState.darkMode
//                           ? 'text-gray-300 hover:bg-gray-700'
//                           : 'text-gray-600 hover:bg-gray-100'
//                       }
//                     `}
//                   >
//                     <item.icon className="w-4 h-4 mr-2" />
//                     {item.name}
//                   </button>
//                 ))}
//               </nav>

//               {/* Right Section */}
//               <div className="flex items-center space-x-3">
//                 {/* Dark Mode Toggle */}
//                 <button
//                   onClick={handleDarkModeToggle}
//                   className={`p-2 rounded-lg transition-colors duration-150 ${
//                     uiState.darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
//                   }`}
//                 >
//                   {uiState.darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
//                 </button>

//                 {/* Notification */}
//                 <button className={`relative p-2 rounded-lg transition-colors duration-150 ${
//                   uiState.darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
//                 }`}>
//                   <Bell className="w-5 h-5" />
//                   <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">3</span>
//                 </button>

//                 {/* User Profile */}
//                 <div className="flex items-center space-x-3">
//                   <div className="text-right hidden sm:block">
//                     <p className={`text-sm font-medium ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                       Admin User
//                     </p>
//                     <p className={`text-xs ${uiState.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
//                       admin@pezzi.com
//                     </p>
//                   </div>
//                   <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
//                     <span className="text-white font-semibold">A</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Main Content - Scrollable Area */}
//         <main className={`
//           flex-1 overflow-y-auto
//           ${uiState.darkMode ? 'bg-gray-900' : 'bg-gray-50'}
//         `}>
//           <div className="px-4 sm:px-6 lg:px-8 py-6">
//             {/* Settings Panel */}
//             {uiState.showSettings && (
//               <div className={`mb-6 p-4 rounded-xl border ${
//                 uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
//               }`}>
//                 <h2 className={`text-lg font-semibold mb-4 ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                   Component Visibility Settings
//                 </h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                   {Object.entries(COMPONENT_VISIBILITY).map(([key, { name }]) => (
//                     <div key={key} className="flex items-center justify-between p-3 border rounded-lg">
//                       <span className={`text-sm ${uiState.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
//                         {name}
//                       </span>
//                       <button
//                         onClick={() => toggleComponentVisibility(key)}
//                         className={`
//                           relative inline-flex h-6 w-11 items-center rounded-full
//                           transition-colors focus:outline-none
//                           ${componentVisibility[key] ? 'bg-blue-600' : uiState.darkMode ? 'bg-gray-600' : 'bg-gray-300'}
//                         `}
//                       >
//                         <span
//                           className={`
//                             inline-block h-4 w-4 transform rounded-full bg-white transition-transform
//                             ${componentVisibility[key] ? 'translate-x-6' : 'translate-x-1'}
//                           `}
//                         />
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Welcome Section */}
//             <div className="mb-6">
//               <h1 className={`text-2xl font-bold ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                 {uiState.activeMenuItem} Dashboard
//               </h1>
//               <p className={`text-sm ${uiState.darkMode ? 'text-gray-400' : 'text-gray-500'} mt-1`}>
//                 Welcome back, Admin! Here's what's happening today.
//               </p>
//             </div>

        
           
//             {/* Search and Filters */}
//             {componentVisibility.searchAndFilter && (
//               <div className="mb-6">
//                 <MemoizedSearchAndFilter
//                   searchTerm={searchTerm}
//                   onSearchChange={setSearchTerm}
//                   selectedDepartment={selectedDepartment}
//                   onDepartmentChange={setSelectedDepartment}
//                   filters={filters}
//                   onFilterChange={updateFilter}
//                   onResetFilters={resetFilters}
//                   darkMode={uiState.darkMode}
//                 />
//               </div>
//             )}

//             {/* Stats Cards */}
//             {componentVisibility.statsCards && (
//               <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-4 mb-6">
//                 {attendanceStats.map((stat, index) => (
//                   <MemoizedStatCard 
//                     key={index} 
//                     stat={stat} 
//                     activeUsers={stats.activeUsers} 
//                     darkMode={uiState.darkMode} 
//                   />
//                 ))}
//               </div>
//             )}

//             {/* First Row - Charts */}
//             {componentVisibility.charts && (
//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//                 <div className={`p-4 rounded-xl shadow-sm border ${
//                   uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
//                 }`}>
//                   <h2 className={`text-lg font-semibold mb-4 ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                     Last 7 Days Attendance
//                   </h2>
//                   <MemoizedAttendanceChart data={last7DaysData} darkMode={uiState.darkMode} />
//                 </div>

//                 <div className={`p-4 rounded-xl shadow-sm border ${
//                   uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
//                 }`}>
//                   <h2 className={`text-lg font-semibold mb-4 ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                     Department Distribution
//                   </h2>
//                   <MemoizedDepartmentPieChart data={departmentData} darkMode={uiState.darkMode} />
//                 </div>
//               </div>
//             )}

//             {/* Second Row - Three Columns */}
//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
//               {/* Left Column - Recent Punches */}
//               {componentVisibility.recentPunches && (
//                 <MemoizedRecentPunchesCard punches={recentPunches} darkMode={uiState.darkMode} />
//               )}

//               {/* Middle Column - Attendance Device */}
//               <div className={uiState.darkMode ? 'dark' : ''}>
//                 <MemoizedAttendanceDeviceCard 
//                   employees={employees}
//                   darkMode={uiState.darkMode}
//                   onViewAllClick={() => console.log('View all clicked')}
//                   onDeviceChange={(deviceId) => console.log('Device changed:', deviceId)}
//                   refreshInterval={30000}
//                 />
//               </div>

//               {/* Right Column - Combined Events Card */}
//               {componentVisibility.combinedEvents && (
//                 <MemoizedCombinedEventsCard
//                   birthdays={birthdays}
//                   anniversaries={anniversaries}
//                   announcements={ANNOUNCEMENTS}
//                   darkMode={uiState.darkMode}
//                   autoRotateInterval={10000}
//                 />
//               )}
//             </div>

//             {/* Third Row - Performance Charts */}
//             {componentVisibility.performanceCharts && (
//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//                 <div className={`p-4 rounded-xl shadow-sm border ${
//                   uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
//                 }`}>
//                   <h2 className={`text-lg font-semibold mb-4 ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                     Attendance Trend 2026
//                   </h2>
//                   <div className="w-full h-[500px]">
//                     <MemoizedTrendComposedChart data={trendData} darkMode={uiState.darkMode} />
//                   </div>
//                 </div>

//                 <div className={`p-4 rounded-xl shadow-sm border ${
//                   uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
//                 }`}>
//                   <h2 className={`text-lg font-semibold mb-4 ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
//                     Department Performance
//                   </h2>
//                   <MemoizedPerformanceRadarChart data={deptPerformance} darkMode={uiState.darkMode} />
//                 </div>
//               </div>
//             )}

//             {/* Employee Table */}
//             {componentVisibility.employeeTable && (
//               <MemoizedEmployeeTable
//                 employees={paginatedEmployees}
//                 currentPage={currentPage}
//                 totalPages={totalPages}
//                 onPageChange={setCurrentPage}
//                 totalItems={filteredEmployees.length}
//                 itemsPerPage={itemsPerPage}
//                 darkMode={uiState.darkMode}
//               />
//             )}
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AttendanceDashboard;


import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { 
  Users, Clock, AlertCircle, CheckCircle, XCircle, 
  Calendar, MapPin, Home, Bell, UserPlus,
  Settings, Menu, Moon, Sun, ChevronLeft, ChevronRight,
  LayoutDashboard, Clock3, CalendarDays, FileSpreadsheet, TrendingUp,
  Briefcase, LogOut, HelpCircle, FileText, Shield, Eye, EyeOff,
  ChevronDown, ChevronUp, Calendar as CalendarIcon, Phone, Megaphone
} from 'lucide-react';
import { useDashboard } from '../hooks/useDashboard';
import StatCard from '../components/dashboard/StatCard';
import AttendanceDeviceCard from '../components/cards/AttendanceDeviceCard';
import FeatureToggle from '../components/dashboard/FeatureToggle';
import SearchAndFilter from '../components/dashboard/SearchAndFilter';
import EmployeeTable from '../components/dashboard/EmployeeTable';
import AttendanceChart from '../components/charts/AttendanceChart';
import DepartmentPieChart from '../components/charts/DepartmentPieChart';
import PerformanceRadarChart from '../components/charts/PerformanceRadarChart';
import TrendComposedChart from '../components/charts/TrendComposedChart';
import RecentPunchesCard from '../components/cards/RecentPunchesCard';
import CombinedEventsCard from '../components/cards/CombinedEventsCard';
import logo from '../assets/logo.png'
import { COLORS } from '../constants/index';
import { generateEmployees } from '../utils/dataGenerator';

// Constants - moved outside component to prevent recreation
const MAIN_NAV_ITEMS = [
  { name: 'Home', icon: Home, path: '/' },
  { name: 'Employee', icon: Users, path: '/employees' },
  { name: 'Attendance', icon: Clock3, path: '/attendance' },
  { name: 'Leave', icon: CalendarDays, path: '/leave' },
  { name: 'Payroll', icon: FileSpreadsheet, path: '/payroll' },
];

const MANAGE_ITEMS = [
  { name: 'Important Dates', icon: Calendar },
  { name: 'Important Number', icon: Phone },
  { name: 'Announcement', icon: Megaphone },
];

const REPORT_ITEMS = [
  { name: 'View Important Dates', icon: Calendar },
  { name: 'Calendar', icon: CalendarIcon },
  { name: 'Complete Session Calendar', icon: CalendarDays },
];

const SIDEBAR_ITEMS = [
  { name: 'Dashboard', icon: LayoutDashboard, hasDropdown: false },
  { name: 'MANAGE', icon: Settings, hasDropdown: true, dropdownItems: MANAGE_ITEMS },
  { name: 'REPORT', icon: TrendingUp, hasDropdown: true, dropdownItems: REPORT_ITEMS },
  { name: 'Settings', icon: Settings, hasDropdown: false },
];

const COMPONENT_VISIBILITY = {
  statsCards: { name: 'Statistics Cards', default: true },
  charts: { name: 'Charts', default: true },
  recentPunches: { name: 'Recent Punches', default: true },
  employeeTable: { name: 'Employee Table', default: true },
  performanceCharts: { name: 'Performance Charts', default: true },
  importantSection: { name: 'Important Section', default: true },
  combinedEvents: { name: 'Combined Events', default: true },
  searchAndFilter: { name: 'Search & Filter', default: true },
};

const IMPORTANT_DATES = [
  { title: 'Board Meeting', date: 'Mar 15, 2026', type: 'meeting' },
  { title: 'Salary Day', date: 'Apr 01, 2026', type: 'payroll' },
  { title: 'Company Holiday', date: 'Apr 15, 2026', type: 'holiday' },
  { title: 'Review Cycle', date: 'Apr 30, 2026', type: 'review' },
];

const IMPORTANT_NUMBERS = [
  { label: 'Emergency', number: '+91 12345 67890', type: 'emergency' },
  { label: 'IT Support', number: '+91 98765 43210', type: 'it' },
  { label: 'HR Helpline', number: '+91 11223 44556', type: 'hr' },
  { label: 'Security', number: '+91 55667 88990', type: 'security' },
];

const ANNOUNCEMENTS = [
  { title: 'Office Closed on Holi', date: 'Mar 25, 2026', priority: 'high' },
  { title: 'New HR Policy Update', date: 'Mar 20, 2026', priority: 'medium' },
  { title: 'Team Building Event', date: 'Mar 28, 2026', priority: 'low' },
  { title: 'System Maintenance', date: 'Mar 18, 2026', priority: 'high' },
];

// Memoized components for better performance
const MemoizedStatCard = React.memo(StatCard);
const MemoizedAttendanceChart = React.memo(AttendanceChart);
const MemoizedDepartmentPieChart = React.memo(DepartmentPieChart);
const MemoizedRecentPunchesCard = React.memo(RecentPunchesCard);
const MemoizedAttendanceDeviceCard = React.memo(AttendanceDeviceCard);
const MemoizedCombinedEventsCard = React.memo(CombinedEventsCard);
const MemoizedTrendComposedChart = React.memo(TrendComposedChart);
const MemoizedPerformanceRadarChart = React.memo(PerformanceRadarChart);
const MemoizedEmployeeTable = React.memo(EmployeeTable);
const MemoizedSearchAndFilter = React.memo(SearchAndFilter);

const AttendanceDashboard = () => {
  // Use refs for values that don't need to trigger re-renders
  const hoverTimeoutRef = useRef(null);
  const mobileMenuTimeoutRef = useRef(null);
  
  // Group related state together
  const [uiState, setUiState] = useState({
    sidebarCollapsed: false,
    mobileSidebarOpen: false,
    darkMode: false,
    activeMenuItem: 'Home',
    activeSidebarItem: 'Dashboard',
    showImportantSection: 'dates',
    showSettings: false,
    isHovering: false
  });
  
  const [expandedDropdowns, setExpandedDropdowns] = useState({});
  const [activeDropdownItem, setActiveDropdownItem] = useState(null);
  const [employees] = useState(() => generateEmployees(100)); // Lazy initialization
  
  const [componentVisibility, setComponentVisibility] = useState(() => 
    Object.keys(COMPONENT_VISIBILITY).reduce((acc, key) => {
      acc[key] = COMPONENT_VISIBILITY[key].default;
      return acc;
    }, {})
  );

  // Check if device is mobile
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Optimized sidebar hover effect - only on desktop
  useEffect(() => {
    // Don't apply hover effects on mobile
    if (isMobile) return;
    
    const { sidebarCollapsed, isHovering, mobileSidebarOpen } = uiState;
    
    // Clear any existing timeout
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }

    if (sidebarCollapsed && isHovering && !mobileSidebarOpen) {
      hoverTimeoutRef.current = setTimeout(() => {
        setUiState(prev => ({ ...prev, sidebarCollapsed: false }));
      }, 150);
    } else if (!sidebarCollapsed && !isHovering && !mobileSidebarOpen) {
      hoverTimeoutRef.current = setTimeout(() => {
        setUiState(prev => ({ ...prev, sidebarCollapsed: true }));
      }, 300);
    }

    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, [uiState.sidebarCollapsed, uiState.isHovering, uiState.mobileSidebarOpen, isMobile]);

  // Handle window resize for mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && uiState.mobileSidebarOpen) {
        setUiState(prev => ({ ...prev, mobileSidebarOpen: false }));
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [uiState.mobileSidebarOpen]);

  const {
    stats,
    departmentData,
    attendanceTypeData,
    last7DaysData,
    recentPunches,
    birthdays,
    anniversaries,
    leaveRequests,
    trendData,
    deptPerformance,
    loading,
    searchTerm,
    setSearchTerm,
    selectedDepartment,
    setSelectedDepartment,
    currentPage,
    setCurrentPage,
    totalPages,
    itemsPerPage,
    filteredEmployees,
    paginatedEmployees,
    filters,
    updateFilter,
    resetFilters,
    featureToggles,
    toggleFeature
  } = useDashboard(500);

  // Memoize expensive computations
  const attendanceStats = useMemo(() => [
    { name: 'ACTIVE USER', value: stats.activeUsers, color: COLORS.primary, icon: Users },
    { name: 'ON TIME', value: stats.todayAttendance.onTime, color: COLORS.success, icon: CheckCircle },
    { name: 'LATE', value: stats.todayAttendance.late, color: COLORS.warning, icon: AlertCircle },
    { name: 'ABSENT', value: stats.todayAttendance.absent, color: COLORS.danger, icon: XCircle },
    { name: 'LEAVE', value: stats.todayAttendance.leave, color: COLORS.purple, icon: Calendar },
    { name: 'TOUR', value: stats.todayAttendance.tour, color: COLORS.pink, icon: MapPin },
    { name: 'HOLIDAY', value: stats.todayAttendance.holiday, color: COLORS.teal, icon: Clock },
    { name: 'WEEKLY OFF', value: stats.todayAttendance.weeklyOff, color: COLORS.gray, icon: Home },
  ], [stats]);

  // Optimized handlers with useCallback
  const toggleComponentVisibility = useCallback((key) => {
    setComponentVisibility(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  }, []);

  const toggleDropdown = useCallback((itemName) => {
    // On mobile, don't collapse sidebar
    if (!isMobile && uiState.sidebarCollapsed) return;
    
    setExpandedDropdowns(prev => ({
      ...prev,
      [itemName]: !prev[itemName]
    }));
  }, [uiState.sidebarCollapsed, isMobile]);

  const handleSidebarItemClick = useCallback((itemName, dropdownItem = null) => {
    if (dropdownItem) {
      setActiveDropdownItem(dropdownItem);
      if (dropdownItem === 'Important Dates') {
        setUiState(prev => ({ ...prev, showImportantSection: 'dates' }));
      } else if (dropdownItem === 'Important Number') {
        setUiState(prev => ({ ...prev, showImportantSection: 'numbers' }));
      } else if (dropdownItem === 'Announcement') {
        setUiState(prev => ({ ...prev, showImportantSection: 'announcements' }));
      }
    } else {
      setUiState(prev => ({ 
        ...prev, 
        activeSidebarItem: itemName,
        showSettings: itemName === 'Settings' ? !prev.showSettings : false
      }));
    }
    
    // Close mobile sidebar after clicking
    if (isMobile) {
      setUiState(prev => ({ ...prev, mobileSidebarOpen: false }));
    }
  }, [isMobile]);

  const handleMobileMenuToggle = useCallback(() => {
    if (mobileMenuTimeoutRef.current) {
      clearTimeout(mobileMenuTimeoutRef.current);
    }
    
    setUiState(prev => ({ ...prev, mobileSidebarOpen: !prev.mobileSidebarOpen }));
    
    // Reset sidebar collapsed state on mobile when opening
    if (!uiState.mobileSidebarOpen && isMobile) {
      setUiState(prev => ({ ...prev, sidebarCollapsed: false }));
    }
  }, [uiState.mobileSidebarOpen, isMobile]);

  const handleDarkModeToggle = useCallback(() => {
    setUiState(prev => ({ ...prev, darkMode: !prev.darkMode }));
  }, []);

  const handleMouseEnter = useCallback(() => {
    // Only apply hover effects on desktop
    if (!isMobile) {
      setUiState(prev => ({ ...prev, isHovering: true }));
    }
  }, [isMobile]);

  const handleMouseLeave = useCallback(() => {
    // Only apply hover effects on desktop
    if (!isMobile) {
      setUiState(prev => ({ ...prev, isHovering: false }));
    }
  }, [isMobile]);

  // Memoized render functions
  const renderSidebarItem = useCallback((item) => {
    const isExpanded = expandedDropdowns[item.name];
    const hasDropdown = item.hasDropdown;
    // On mobile, always show full content
    const shouldShowFull = isMobile || !uiState.sidebarCollapsed;
    const isActive = uiState.activeSidebarItem === item.name && !hasDropdown;

    return (
      <div key={item.name}>
        <button
          onClick={() => {
            if (hasDropdown) {
              toggleDropdown(item.name);
            } else {
              handleSidebarItemClick(item.name);
            }
          }}
          className={`
            flex items-center w-full px-4 py-3 mb-1 mx-2 rounded-lg
            transition-colors duration-150 relative group cursor-pointer
            ${shouldShowFull ? 'justify-between' : 'justify-center'}
            ${isActive
              ? uiState.darkMode 
                ? 'bg-blue-600 text-white' 
                : 'bg-blue-50 text-blue-600'
              : uiState.darkMode
                ? 'text-gray-300 hover:bg-gray-700'
                : 'text-gray-600 hover:bg-gray-100'
            }
            ${hasDropdown ? 'font-semibold' : ''}
            ${item.name === 'MANAGE' || item.name === 'REPORT' ? 'text-sm uppercase tracking-wider mt-4' : ''}
          `}
        >
          <div className="flex items-center">
            <item.icon className={`w-5 h-5 flex-shrink-0 ${shouldShowFull ? 'mr-3' : ''}`} />
            {shouldShowFull && (
              <span className="text-sm font-medium truncate">{item.name}</span>
            )}
          </div>
          
          {hasDropdown && shouldShowFull && (
            <span className="ml-2">
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          )}

          {/* Tooltip - only show on desktop when collapsed */}
          {!isMobile && uiState.sidebarCollapsed && !shouldShowFull && (
            <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none">
              {item.name}
            </div>
          )}
        </button>

        {/* Dropdown Items */}
        {hasDropdown && isExpanded && shouldShowFull && (
          <div className="ml-8 mt-1 mb-2 space-y-1">
            {item.dropdownItems.map((dropdownItem, idx) => (
              <button
                key={idx}
                onClick={() => handleSidebarItemClick(item.name, dropdownItem.name)}
                className={`
                  flex items-center w-full px-4 py-2 rounded-lg text-sm
                  transition-colors duration-150 group cursor-pointer
                  ${activeDropdownItem === dropdownItem.name
                    ? uiState.darkMode
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-50 text-blue-600'
                    : uiState.darkMode
                      ? 'text-gray-400 hover:bg-gray-700 hover:text-gray-200'
                      : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
                  }
                `}
              >
                <dropdownItem.icon className="w-4 h-4 mr-3 flex-shrink-0" />
                <span className="truncate">{dropdownItem.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }, [expandedDropdowns, uiState.sidebarCollapsed, uiState.darkMode, uiState.activeSidebarItem, activeDropdownItem, isMobile, toggleDropdown, handleSidebarItemClick]);

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${uiState.darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className={`mt-4 ${uiState.darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${uiState.darkMode ? 'bg-gray-900' : 'bg-gray-50'} flex`}>
      {/* Mobile Sidebar Overlay with hardware acceleration */}
      {uiState.mobileSidebarOpen && (
        <div 
          className="fixed inset-0 transition-opacity duration-200 ease-out  bg-opacity-50 z-40 lg:hidden will-change-transform"
          onClick={() => setUiState(prev => ({ ...prev, mobileSidebarOpen: false }))}
        />
      )}

      {/* Sidebar with hardware acceleration */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          transform transition-transform duration-200 ease-out will-change-transform
          ${!isMobile && uiState.sidebarCollapsed ? 'w-20' : 'w-64'}
          ${uiState.mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}
          border-r shadow-lg flex flex-col
          overflow-y-auto
        `}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ height: '100vh' }}
      >
        {/* Sidebar Header with Logo */}
        <div className={`p-4 border-b ${uiState.darkMode ? 'border-gray-700' : 'border-gray-200'} flex-shrink-0`}>
          <div className="flex items-center justify-between">
            {(!isMobile && uiState.sidebarCollapsed) ? (
              <div className="w-10 h-10 rounded-lg overflow-hidden mx-auto">
                <img 
                  src={logo} 
                  alt="Pezzi Softech"
                  className="w-full h-full object-contain"
                  loading="eager"
                />
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                  <img 
                    src={logo} 
                    alt="Pezzi Softech Logo"
                    className="w-full h-full object-contain"
                    loading="eager"
                  />
                </div>
                <div>
                  <span className={`font-semibold text-lg block truncate ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Softech India LLP
                  </span>
                </div>
              </div>
            )}
            {/* Only show collapse button on desktop */}
            {!isMobile && (
              <button
                onClick={() => setUiState(prev => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }))}
                className={`hidden lg:block p-1 rounded-lg flex-shrink-0 ${
                  uiState.darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'
                }`}
              >
                {uiState.sidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
              </button>
            )}
          </div>
        </div>

        {/* Sidebar Navigation Items */}
        <nav className="flex-1 py-4">
          {SIDEBAR_ITEMS.map(renderSidebarItem)}
        </nav>

        {/* Logout Button at Bottom */}
        <div className={`p-4 border-t ${uiState.darkMode ? 'border-gray-700' : 'border-gray-200'} flex-shrink-0`}>
          <button
            className={`
              flex items-center w-full px-4 py-2 rounded-lg
              transition-colors duration-150
              ${(!isMobile && uiState.sidebarCollapsed) ? 'justify-center' : 'justify-start'}
              ${uiState.darkMode ? 'text-gray-400 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-100'}
            `}
          >
            <LogOut className={`w-5 h-5 ${(!isMobile && uiState.sidebarCollapsed) ? '' : 'mr-3'}`} />
            {(!isMobile && uiState.sidebarCollapsed) ? null : <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Rest of the component remains the same... */}
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header with Main Navigation */}
        <header className={`
          sticky top-0 z-30 shadow-sm flex-shrink-0
          ${uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}
          border-b
        `}>
          <div className="px-4 sm:px-6 lg:px-8 py-2">
            <div className="flex items-center justify-between">
              {/* Mobile menu button with logo and company name */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleMobileMenuToggle}
                  className="lg:hidden p-2 rounded-lg active:bg-gray-100 dark:active:bg-gray-700"
                >
                  <Menu className={`w-5 h-5 ${uiState.darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
                </button>
                
                {/* Logo and Company Name - Visible only on mobile */}
                {isMobile && (
                  <>
                    <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0 lg:hidden">
                      <img 
                        src={logo} 
                        alt="Pezzi Softech Logo"
                        className="w-full h-full object-contain"
                        loading="eager"
                      />
                    </div>
                    <div className="lg:hidden">
                      <span className={`font-semibold text-base block truncate ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
                        Softech India LLP
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Main Navigation Items */}
              <nav className="hidden lg:flex items-center space-x-1">
                {MAIN_NAV_ITEMS.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => setUiState(prev => ({ ...prev, activeMenuItem: item.name }))}
                    className={`
                      flex items-center px-4 py-2 rounded-lg text-sm font-medium
                      transition-colors duration-150
                      ${uiState.activeMenuItem === item.name
                        ? uiState.darkMode
                          ? 'bg-blue-600 text-white'
                          : 'bg-blue-50 text-blue-600'
                        : uiState.darkMode
                          ? 'text-gray-300 hover:bg-gray-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }
                    `}
                  >
                    <item.icon className="w-4 h-4 mr-2" />
                    {item.name}
                  </button>
                ))}
              </nav>

              {/* Right Section */}
              <div className="flex items-center space-x-3">
                {/* Dark Mode Toggle */}
                <button
                  onClick={handleDarkModeToggle}
                  className={`p-2 rounded-lg transition-colors duration-150 ${
                    uiState.darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
                  }`}
                >
                  {uiState.darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>

                {/* Notification */}
                <button className={`relative p-2 rounded-lg transition-colors duration-150 ${
                  uiState.darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
                }`}>
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">3</span>
                </button>

                {/* User Profile */}
                <div className="flex items-center space-x-3">
                  <div className="text-right hidden sm:block">
                    <p className={`text-sm font-medium ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Admin User
                    </p>
                    <p className={`text-xs ${uiState.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      admin@pezzi.com
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold">A</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content - Scrollable Area */}
        <main className={`
          flex-1 overflow-y-auto
          ${uiState.darkMode ? 'bg-gray-900' : 'bg-gray-50'}
        `}>
          <div className="px-4 sm:px-6 lg:px-8 py-6">
            {/* Settings Panel */}
            {uiState.showSettings && (
              <div className={`mb-6 p-4 rounded-xl border ${
                uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
              }`}>
                <h2 className={`text-lg font-semibold mb-4 ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Component Visibility Settings
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(COMPONENT_VISIBILITY).map(([key, { name }]) => (
                    <div key={key} className="flex items-center justify-between p-3 border rounded-lg">
                      <span className={`text-sm ${uiState.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        {name}
                      </span>
                      <button
                        onClick={() => toggleComponentVisibility(key)}
                        className={`
                          relative inline-flex h-6 w-11 items-center rounded-full
                          transition-colors focus:outline-none
                          ${componentVisibility[key] ? 'bg-blue-600' : uiState.darkMode ? 'bg-gray-600' : 'bg-gray-300'}
                        `}
                      >
                        <span
                          className={`
                            inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                            ${componentVisibility[key] ? 'translate-x-6' : 'translate-x-1'}
                          `}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Welcome Section */}
            <div className="mb-6">
              <h1 className={`text-2xl font-bold ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
                {uiState.activeMenuItem} Dashboard
              </h1>
              <p className={`text-sm ${uiState.darkMode ? 'text-gray-400' : 'text-gray-500'} mt-1`}>
                Welcome back, Admin! Here's what's happening today.
              </p>
            </div>

            {/* Search and Filters */}
            {componentVisibility.searchAndFilter && (
              <div className="mb-6">
                <MemoizedSearchAndFilter
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                  selectedDepartment={selectedDepartment}
                  onDepartmentChange={setSelectedDepartment}
                  filters={filters}
                  onFilterChange={updateFilter}
                  onResetFilters={resetFilters}
                  darkMode={uiState.darkMode}
                />
              </div>
            )}

            {/* Stats Cards */}
            {componentVisibility.statsCards && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-4 mb-6">
                {attendanceStats.map((stat, index) => (
                  <MemoizedStatCard 
                    key={index} 
                    stat={stat} 
                    activeUsers={stats.activeUsers} 
                    darkMode={uiState.darkMode} 
                  />
                ))}
              </div>
            )}

            {/* First Row - Charts */}
            {componentVisibility.charts && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className={`p-4 rounded-xl shadow-sm border ${
                  uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
                }`}>
                  <h2 className={`text-lg font-semibold mb-4 ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Last 7 Days Attendance
                  </h2>
                  <MemoizedAttendanceChart data={last7DaysData} darkMode={uiState.darkMode} />
                </div>

                <div className={`p-4 rounded-xl shadow-sm border ${
                  uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
                }`}>
                  <h2 className={`text-lg font-semibold mb-4 ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Department Distribution
                  </h2>
                  <MemoizedDepartmentPieChart data={departmentData} darkMode={uiState.darkMode} />
                </div>
              </div>
            )}

            {/* Second Row - Three Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              {/* Left Column - Recent Punches */}
              {componentVisibility.recentPunches && (
                <MemoizedRecentPunchesCard punches={recentPunches} darkMode={uiState.darkMode} />
              )}

              {/* Middle Column - Attendance Device */}
              <div className={uiState.darkMode ? 'dark' : ''}>
                <MemoizedAttendanceDeviceCard 
                  employees={employees}
                  darkMode={uiState.darkMode}
                  onViewAllClick={() => console.log('View all clicked')}
                  onDeviceChange={(deviceId) => console.log('Device changed:', deviceId)}
                  refreshInterval={30000}
                />
              </div>

              {/* Right Column - Combined Events Card */}
              {componentVisibility.combinedEvents && (
                <MemoizedCombinedEventsCard
                  birthdays={birthdays}
                  anniversaries={anniversaries}
                  announcements={ANNOUNCEMENTS}
                  darkMode={uiState.darkMode}
                  autoRotateInterval={10000}
                />
              )}
            </div>

            {/* Third Row - Performance Charts */}
            {componentVisibility.performanceCharts && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className={`p-4 rounded-xl shadow-sm border ${
                  uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
                }`}>
                  <h2 className={`text-lg font-semibold mb-4 ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Attendance Trend 2026
                  </h2>
                  <div className="w-full h-[500px]">
                    <MemoizedTrendComposedChart data={trendData} darkMode={uiState.darkMode} />
                  </div>
                </div>

                <div className={`p-4 rounded-xl shadow-sm border ${
                  uiState.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
                }`}>
                  <h2 className={`text-lg font-semibold mb-4 ${uiState.darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Department Performance
                  </h2>
                  <MemoizedPerformanceRadarChart data={deptPerformance} darkMode={uiState.darkMode} />
                </div>
              </div>
            )}

            {/* Employee Table */}
            {componentVisibility.employeeTable && (
              <MemoizedEmployeeTable
                employees={paginatedEmployees}
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                totalItems={filteredEmployees.length}
                itemsPerPage={itemsPerPage}
                darkMode={uiState.darkMode}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AttendanceDashboard;