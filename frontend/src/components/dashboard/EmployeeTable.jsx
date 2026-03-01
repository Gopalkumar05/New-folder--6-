// // components/EmployeeTable.jsx
// import React from 'react';
// import { ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';
// import { ATTENDANCE_TYPES, EMPLOYEE_STATUS } from '../../constants/index';

// const EmployeeTable = ({ 
//   employees, 
//   currentPage, 
//   totalPages, 
//   onPageChange,
//   totalItems,
//   itemsPerPage 
// }) => {
//   const getAttendanceTypeColor = (type) => {
//     switch(type) {
//       case ATTENDANCE_TYPES.BIOMETRIC:
//         return 'bg-blue-100 text-blue-600';
//       case ATTENDANCE_TYPES.MOBILE:
//         return 'bg-green-100 text-green-600';
//       case ATTENDANCE_TYPES.MANUAL:
//         return 'bg-yellow-100 text-yellow-600';
//       default:
//         return 'bg-gray-100 text-gray-600';
//     }
//   };

//   const getStatusColor = (status) => {
//     return status === EMPLOYEE_STATUS.ACTIVE 
//       ? 'bg-green-100 text-green-600' 
//       : 'bg-gray-100 text-gray-600';
//   };

//   const startItem = (currentPage - 1) * itemsPerPage + 1;
//   const endItem = Math.min(currentPage * itemsPerPage, totalItems);

//   return (
//     <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
//       <div className="overflow-x-auto">
//         <table className="w-full min-w-[800px]">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Emp Code</th>
//               <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//               <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
//               <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Designation</th>
//               <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Attendance Type</th>
//               <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
//               <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-200">
//             {employees.map((emp) => (
//               <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
//                 <td className="px-4 sm:px-6 py-4 text-sm font-medium text-gray-900">{emp.empCode}</td>
//                 <td className="px-4 sm:px-6 py-4 text-sm text-gray-900">{emp.name}</td>
//                 <td className="px-4 sm:px-6 py-4 text-sm text-gray-500">{emp.department}</td>
//                 <td className="px-4 sm:px-6 py-4 text-sm text-gray-500">{emp.designation}</td>
//                 <td className="px-4 sm:px-6 py-4 text-sm">
//                   <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAttendanceTypeColor(emp.attendanceType)}`}>
//                     {emp.attendanceType}
//                   </span>
//                 </td>
//                 <td className="px-4 sm:px-6 py-4 text-sm">
//                   <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(emp.status)}`}>
//                     {emp.status}
//                   </span>
//                 </td>
//                 <td className="px-4 sm:px-6 py-4 text-sm">
//                   <button className="text-blue-600 hover:text-blue-800 mr-3">View</button>
//                   <button className="text-gray-400 hover:text-gray-600">
//                     <MoreVertical className="w-4 h-4" />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {employees.length === 0 ? (
//         <div className="text-center py-8 text-gray-500">
//           No employees found matching the filters
//         </div>
//       ) : (
//         <div className="px-4 sm:px-6 py-4 border-t border-gray-100">
//           <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
//             <p className="text-sm text-gray-500">
//               Showing {startItem} to {endItem} of {totalItems} employees
//             </p>
//             <div className="flex space-x-2">
//               <button
//                 onClick={() => onPageChange(currentPage - 1)}
//                 disabled={currentPage === 1}
//                 className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
//               >
//                 <ChevronLeft className="w-4 h-4 mr-1" />
//                 Previous
//               </button>
              
//               {[...Array(Math.min(5, totalPages))].map((_, i) => {
//                 let pageNum;
//                 if (totalPages <= 5) {
//                   pageNum = i + 1;
//                 } else if (currentPage <= 3) {
//                   pageNum = i + 1;
//                 } else if (currentPage >= totalPages - 2) {
//                   pageNum = totalPages - 4 + i;
//                 } else {
//                   pageNum = currentPage - 2 + i;
//                 }
                
//                 return (
//                   <button
//                     key={i}
//                     onClick={() => onPageChange(pageNum)}
//                     className={`px-3 py-1 rounded text-sm ${
//                       currentPage === pageNum
//                         ? 'bg-blue-500 text-white'
//                         : 'border border-gray-300 hover:bg-gray-50'
//                     }`}
//                   >
//                     {pageNum}
//                   </button>
//                 );
//               })}
              
//               <button
//                 onClick={() => onPageChange(currentPage + 1)}
//                 disabled={currentPage === totalPages}
//                 className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
//               >
//                 Next
//                 <ChevronRight className="w-4 h-4 ml-1" />
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default EmployeeTable;

// components/dashboard/EmployeeTable.jsx


// import React, { useState } from 'react';
// import { ChevronLeft, ChevronRight, Filter, X } from 'lucide-react';

// const EmployeeTable = ({ 
//   employees, 
//   currentPage, 
//   totalPages, 
//   onPageChange, 
//   totalItems, 
//   itemsPerPage, 
//   darkMode,
//   onEmployeeClick 
// }) => {
//   const [selectedEmployee, setSelectedEmployee] = useState(null);
//   const [filterPosition, setFilterPosition] = useState({ top: 0, left: 0 });

//   const handleNameClick = (employee, event) => {
//     const rect = event.target.getBoundingClientRect();
//     setFilterPosition({
//       top: rect.bottom + window.scrollY + 5,
//       left: rect.left + window.scrollX
//     });
//     setSelectedEmployee(selectedEmployee?.id === employee.id ? null : employee);
//   };

//   const getAttendanceColor = (status) => {
//     switch(status) {
//       case 'Present': return 'text-green-500';
//       case 'Late': return 'text-yellow-500';
//       case 'Absent': return 'text-red-500';
//       case 'Leave': return 'text-purple-500';
//       case 'Tour': return 'text-pink-500';
//       default: return 'text-gray-500';
//     }
//   };

//   return (
//     <div className={`relative rounded-xl shadow-sm border overflow-hidden ${
//       darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
//     }`}>
//       {/* Table Header */}
//       <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
//         <div className="flex items-center justify-between">
//           <h2 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//             Employee Directory
//           </h2>
//           <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
//             Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} employees
//           </span>
//         </div>
//       </div>

//       {/* Table - Horizontal Scrollable */}
//       <div className="overflow-x-auto">
//         <table className="w-full min-w-[1200px]">
//           <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
//             <tr>
//               <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
//                 darkMode ? 'text-gray-300' : 'text-gray-500'
//               }`}>
//                 Employee
//               </th>
//               <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
//                 darkMode ? 'text-gray-300' : 'text-gray-500'
//               }`}>
//                 Department
//               </th>
//               <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
//                 darkMode ? 'text-gray-300' : 'text-gray-500'
//               }`}>
//                 Designation
//               </th>
//               <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
//                 darkMode ? 'text-gray-300' : 'text-gray-500'
//               }`}>
//                 Today's Status
//               </th>
//               <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
//                 darkMode ? 'text-gray-300' : 'text-gray-500'
//               }`}>
//                 Check In
//               </th>
//               <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
//                 darkMode ? 'text-gray-300' : 'text-gray-500'
//               }`}>
//                 Check Out
//               </th>
//               <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
//                 darkMode ? 'text-gray-300' : 'text-gray-500'
//               }`}>
//                 Working Hours
//               </th>
//               <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
//                 darkMode ? 'text-gray-300' : 'text-gray-500'
//               }`}>
//                 Overtime
//               </th>
//               <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
//                 darkMode ? 'text-gray-300' : 'text-gray-500'
//               }`}>
//                 Attendance %
//               </th>
//               <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
//                 darkMode ? 'text-gray-300' : 'text-gray-500'
//               }`}>
//                 Late Count
//               </th>
//               <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
//                 darkMode ? 'text-gray-300' : 'text-gray-500'
//               }`}>
//                 Leave Balance
//               </th>
//             </tr>
//           </thead>
//           <tbody className={`divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
//             {employees.map((employee) => (
//               <tr 
//                 key={employee.id} 
//                 className={`${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} transition-colors relative`}
//               >
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <div className="flex items-center">
//                     <div className="flex-shrink-0 h-10 w-10">
//                       <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
//                         <span className="text-white font-medium">
//                           {employee.name.split(' ').map(n => n[0]).join('')}
//                         </span>
//                       </div>
//                     </div>
//                     <div className="ml-4">
//                       <button
//                         onClick={(e) => handleNameClick(employee, e)}
//                         className={`text-sm font-medium hover:underline focus:outline-none ${
//                           darkMode ? 'text-white' : 'text-gray-900'
//                         }`}
//                       >
//                         {employee.name}
//                       </button>
//                       <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
//                         {employee.employeeId}
//                       </div>
//                     </div>
//                   </div>

//                   {/* Employee Filter Popup */}
//                   {selectedEmployee?.id === employee.id && (
//                     <div 
//                       className="fixed z-50"
//                       style={{
//                         top: filterPosition.top,
//                         left: filterPosition.left
//                       }}
//                     >
//                       <div className={`p-4 rounded-lg shadow-xl border min-w-[250px] ${
//                         darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
//                       }`}>
//                         <div className="flex items-center justify-between mb-3">
//                           <h3 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                             {employee.name} - Details
//                           </h3>
//                           <button
//                             onClick={() => setSelectedEmployee(null)}
//                             className={`p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700`}
//                           >
//                             <X className="w-4 h-4" />
//                           </button>
//                         </div>
                        
//                         <div className="space-y-2">
//                           <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                             <span className="font-medium">Department:</span> {employee.department}
//                           </div>
//                           <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                             <span className="font-medium">Designation:</span> {employee.designation}
//                           </div>
//                           <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                             <span className="font-medium">Email:</span> {employee.email}
//                           </div>
//                           <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                             <span className="font-medium">Phone:</span> {employee.phone}
//                           </div>
//                           <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                             <span className="font-medium">Join Date:</span> {employee.joinDate}
//                           </div>
                          
//                           <div className="pt-2 mt-2 border-t border-gray-200 dark:border-gray-700">
//                             <h4 className={`font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                               Quick Filters
//                             </h4>
//                             <div className="flex flex-wrap gap-2">
//                               <button className="px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600">
//                                 View Attendance
//                               </button>
//                               <button className="px-2 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600">
//                                 View Leaves
//                               </button>
//                               <button className="px-2 py-1 text-xs bg-purple-500 text-white rounded hover:bg-purple-600">
//                                 View Details
//                               </button>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </td>
//                 <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                   {employee.department}
//                 </td>
//                 <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                   {employee.designation}
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <span className={`text-sm font-medium ${getAttendanceColor(employee.todayStatus)}`}>
//                     {employee.todayStatus}
//                   </span>
//                 </td>
//                 <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                   {employee.checkIn}
//                 </td>
//                 <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                   {employee.checkOut}
//                 </td>
//                 <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                   {employee.workingHours}
//                 </td>
//                 <td className={`px-6 py-4 whitespace-nowrap text-sm ${
//                   employee.overtime > 0 ? 'text-green-500' : darkMode ? 'text-gray-400' : 'text-gray-500'
//                 }`}>
//                   {employee.overtime > 0 ? `${employee.overtime}h` : '-'}
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <div className="flex items-center">
//                     <span className={`text-sm font-medium mr-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
//                       {employee.attendancePercentage}%
//                     </span>
//                     <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
//                       <div 
//                         className="h-full bg-blue-500 rounded-full"
//                         style={{ width: `${employee.attendancePercentage}%` }}
//                       />
//                     </div>
//                   </div>
//                 </td>
//                 <td className={`px-6 py-4 whitespace-nowrap text-sm ${
//                   employee.lateCount > 3 ? 'text-red-500' : darkMode ? 'text-gray-300' : 'text-gray-600'
//                 }`}>
//                   {employee.lateCount}
//                 </td>
//                 <td className={`px-6 py-4 whitespace-nowrap text-sm ${
//                   employee.leaveBalance < 2 ? 'text-red-500' : darkMode ? 'text-gray-300' : 'text-gray-600'
//                 }`}>
//                   {employee.leaveBalance} days
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className={`px-6 py-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
//         <div className="flex items-center justify-between">
//           <button
//             onClick={() => onPageChange(currentPage - 1)}
//             disabled={currentPage === 1}
//             className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium ${
//               currentPage === 1
//                 ? darkMode ? 'text-gray-600 cursor-not-allowed' : 'text-gray-400 cursor-not-allowed'
//                 : darkMode 
//                   ? 'text-gray-300 hover:bg-gray-700' 
//                   : 'text-gray-700 hover:bg-gray-100'
//             }`}
//           >
//             <ChevronLeft className="w-4 h-4" />
//             <span>Previous</span>
//           </button>
          
//           <div className="flex items-center space-x-2">
//             {[...Array(totalPages)].map((_, i) => (
//               <button
//                 key={i}
//                 onClick={() => onPageChange(i + 1)}
//                 className={`w-8 h-8 rounded-lg text-sm font-medium ${
//                   currentPage === i + 1
//                     ? 'bg-blue-500 text-white'
//                     : darkMode
//                       ? 'text-gray-300 hover:bg-gray-700'
//                       : 'text-gray-600 hover:bg-gray-100'
//                 }`}
//               >
//                 {i + 1}
//               </button>
//             ))}
//           </div>

//           <button
//             onClick={() => onPageChange(currentPage + 1)}
//             disabled={currentPage === totalPages}
//             className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium ${
//               currentPage === totalPages
//                 ? darkMode ? 'text-gray-600 cursor-not-allowed' : 'text-gray-400 cursor-not-allowed'
//                 : darkMode 
//                   ? 'text-gray-300 hover:bg-gray-700' 
//                   : 'text-gray-700 hover:bg-gray-100'
//             }`}
//           >
//             <span>Next</span>
//             <ChevronRight className="w-4 h-4" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EmployeeTable;


// components/dashboard/EmployeeTable.jsx
import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Filter, X, Eye, Calendar, Clock, User } from 'lucide-react';

const EmployeeTable = ({ 
  employees, 
  currentPage, 
  totalPages, 
  onPageChange, 
  totalItems, 
  itemsPerPage, 
  darkMode,
  onEmployeeClick 
}) => {
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [filterPosition, setFilterPosition] = useState({ top: 0, left: 0 });
  const filterRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setSelectedEmployee(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNameClick = (employee, event) => {
    event.stopPropagation();
    const rect = event.currentTarget.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
    
    setFilterPosition({
      top: rect.bottom + scrollTop + 5,
      left: rect.left + scrollLeft
    });
    
    if (selectedEmployee?.id === employee.id) {
      setSelectedEmployee(null);
    } else {
      setSelectedEmployee(employee);
    }
  };

  const getAttendanceColor = (status) => {
    switch(status) {
      case 'Present': return 'text-green-500';
      case 'Late': return 'text-yellow-500';
      case 'Absent': return 'text-red-500';
      case 'Leave': return 'text-purple-500';
      case 'Tour': return 'text-pink-500';
      default: return 'text-gray-500';
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      'Present': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      'Late': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      'Absent': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      'Leave': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
      'Tour': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300',
    };
    return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
  };

  return (
    <div className={`relative rounded-xl shadow-sm border overflow-hidden ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    }`}>
      {/* Table Header with Horizontal Scroll */}
      <div className={`px-4 sm:px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <h2 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Employee Directory
          </h2>
          <div className="flex items-center space-x-4">
            <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems}
            </span>
            <button className={`p-2 rounded-lg ${
              darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
            }`}>
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scrollable Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1200px]">
          <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <tr>
              <th className={`px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                darkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>Employee</th>
              <th className={`px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                darkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>Department</th>
              <th className={`px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                darkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>Designation</th>
              <th className={`px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                darkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>Status</th>
              <th className={`px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                darkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>Check In</th>
              <th className={`px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                darkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>Check Out</th>
              <th className={`px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                darkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>Working Hrs</th>
              <th className={`px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                darkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>Attendance %</th>
              <th className={`px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                darkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>Late Count</th>
              <th className={`px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                darkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>Leave Balance</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
            {employees.map((employee) => (
              <tr 
                key={employee.id} 
                className={`${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} transition-colors relative`}
              >
                <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                        <span className="text-white font-medium text-sm">
                          {employee.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                        </span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <button
                        onClick={(e) => handleNameClick(employee, e)}
                        className={`text-sm font-medium hover:underline focus:outline-none text-left ${
                          darkMode ? 'text-white' : 'text-gray-900'
                        }`}
                      >
                        {employee.name}
                      </button>
                      <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {employee.employeeId}
                      </div>
                    </div>
                  </div>
                </td>
                <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {employee.department}
                </td>
                <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {employee.designation}
                </td>
                <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(employee.todayStatus)}`}>
                    {employee.todayStatus}
                  </span>
                </td>
                <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {employee.checkIn}
                </td>
                <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {employee.checkOut}
                </td>
                <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {employee.workingHours}
                </td>
                <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className={`text-sm font-medium mr-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {employee.attendancePercentage}%
                    </span>
                    <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: `${employee.attendancePercentage}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${
                  employee.lateCount > 3 ? 'text-red-500' : darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {employee.lateCount}
                </td>
                <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${
                  employee.leaveBalance < 2 ? 'text-red-500' : darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {employee.leaveBalance} days
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Employee Filter Popup */}
      {selectedEmployee && (
        <div 
          ref={filterRef}
          className="fixed z-50 animate-fadeIn"
          style={{
            top: filterPosition.top,
            left: Math.min(filterPosition.left, window.innerWidth - 320)
          }}
        >
          <div className={`p-4 rounded-lg shadow-xl border min-w-[280px] max-w-[320px] ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                  <span className="text-white font-medium text-xs">
                    {selectedEmployee.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className={`font-medium text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {selectedEmployee.name}
                  </h3>
                  <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {selectedEmployee.employeeId}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedEmployee(null)}
                className={`p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Employee Details */}
            <div className="space-y-2 mb-3 pb-3 border-b border-gray-200 dark:border-gray-700">
              <div className="flex justify-between text-sm">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Department:</span>
                <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {selectedEmployee.department}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Designation:</span>
                <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {selectedEmployee.designation}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Today's Status:</span>
                <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusBadge(selectedEmployee.todayStatus)}`}>
                  {selectedEmployee.todayStatus}
                </span>
              </div>
            </div>

            {/* Filter Actions */}
            <div className="space-y-2">
              <h4 className={`text-xs font-semibold uppercase mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Quick Filters
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <button className="flex items-center justify-center space-x-1 px-3 py-2 text-xs bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                  <Eye className="w-3 h-3" />
                  <span>Profile</span>
                </button>
                <button className="flex items-center justify-center space-x-1 px-3 py-2 text-xs bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                  <Calendar className="w-3 h-3" />
                  <span>Attendance</span>
                </button>
                <button className="flex items-center justify-center space-x-1 px-3 py-2 text-xs bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors">
                  <Clock className="w-3 h-3" />
                  <span>Leaves</span>
                </button>
                <button className="flex items-center justify-center space-x-1 px-3 py-2 text-xs bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
                  <User className="w-3 h-3" />
                  <span>Details</span>
                </button>
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between text-xs">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Attendance %</span>
                <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {selectedEmployee.attendancePercentage}%
                </span>
              </div>
              <div className="flex items-center justify-between text-xs mt-1">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Leave Balance</span>
                <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {selectedEmployee.leaveBalance} days
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className={`px-4 sm:px-6 py-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Page {currentPage} of {totalPages}
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm font-medium ${
                currentPage === 1
                  ? darkMode ? 'text-gray-600 cursor-not-allowed' : 'text-gray-400 cursor-not-allowed'
                  : darkMode 
                    ? 'text-gray-300 hover:bg-gray-700' 
                    : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>
            
            <div className="flex items-center space-x-1">
              {[...Array(Math.min(5, totalPages))].map((_, i) => {
                let pageNum = i + 1;
                if (totalPages > 5 && currentPage > 3) {
                  pageNum = currentPage - 2 + i;
                }
                if (pageNum <= totalPages) {
                  return (
                    <button
                      key={i}
                      onClick={() => onPageChange(pageNum)}
                      className={`w-8 h-8 rounded-lg text-sm font-medium ${
                        currentPage === pageNum
                          ? 'bg-blue-500 text-white'
                          : darkMode
                            ? 'text-gray-300 hover:bg-gray-700'
                            : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                }
                return null;
              })}
            </div>

            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm font-medium ${
                currentPage === totalPages
                  ? darkMode ? 'text-gray-600 cursor-not-allowed' : 'text-gray-400 cursor-not-allowed'
                  : darkMode 
                    ? 'text-gray-300 hover:bg-gray-700' 
                    : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* CSS for animation */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
};

export default EmployeeTable;