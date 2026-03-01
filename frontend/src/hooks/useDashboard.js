// hooks/useDashboard.js
import { useState, useEffect, useMemo } from 'react';
import { 
  generateEmployees, 
  calculateAttendanceStats,
  getDepartmentDistribution,
  getAttendanceTypeData,
  generateLast7DaysAttendance,
  generateRecentPunches,
  getBirthdaysThisMonth,
  getAnniversariesThisMonth,
  generateLeaveRequests,
  generateMonthlyTrend,
  generateDepartmentPerformance
} from '../utils/dataGenerator';
import { EMPLOYEE_STATUS } from '../constants/index';

export const useDashboard = (employeeCount = 500) => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [filters, setFilters] = useState({
    status: 'All',
    attendanceType: 'All'
  });

  // Toggle states for features
  const [featureToggles, setFeatureToggles] = useState({
    statsCards: true,
    charts: true,
    recentPunches: true,
    birthdays: true,
    anniversaries: true,
    leaveRequests: true,
    employeeTable: true,
    performanceCharts: true
  });

  useEffect(() => {
    // Generate employees data
    const data = generateEmployees(employeeCount);
    setEmployees(data);
    setLoading(false);
  }, [employeeCount]);

  // Memoized calculations
  const stats = useMemo(() => calculateAttendanceStats(employees), [employees]);
  
  const departmentData = useMemo(() => getDepartmentDistribution(employees), [employees]);
  
  const attendanceTypeData = useMemo(() => getAttendanceTypeData(employees), [employees]);
  
  const last7DaysData = useMemo(() => 
    generateLast7DaysAttendance(stats.activeUsers), [stats.activeUsers]);
  
  const recentPunches = useMemo(() => 
    generateRecentPunches(employees, 8), [employees]);
  
  const birthdays = useMemo(() => 
    getBirthdaysThisMonth(employees), [employees]);
  
  const anniversaries = useMemo(() => 
    getAnniversariesThisMonth(employees), [employees]);
  
  const leaveRequests = useMemo(() => 
    generateLeaveRequests(employees), [employees]);
  
  const trendData = useMemo(() => 
    generateMonthlyTrend(), []);
  
  const deptPerformance = useMemo(() => 
    generateDepartmentPerformance(departmentData), [departmentData]);

  // Filter employees based on search and filters
  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const matchesSearch = 
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.empCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesDepartment = selectedDepartment === 'All Departments' || 
        emp.department === selectedDepartment;
      
      const matchesStatus = filters.status === 'All' || 
        emp.status === filters.status;
      
      const matchesAttendanceType = filters.attendanceType === 'All' || 
        emp.attendanceType === filters.attendanceType;
      
      return matchesSearch && matchesDepartment && matchesStatus && matchesAttendanceType;
    });
  }, [employees, searchTerm, selectedDepartment, filters]);

  // Pagination
  const paginatedEmployees = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredEmployees.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredEmployees, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);

  const toggleFeature = (feature) => {
    setFeatureToggles(prev => ({
      ...prev,
      [feature]: !prev[feature]
    }));
  };

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedDepartment('All Departments');
    setFilters({
      status: 'All',
      attendanceType: 'All'
    });
    setCurrentPage(1);
  };

  return {
    employees,
    filteredEmployees,
    paginatedEmployees,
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
    filters,
    updateFilter,
    resetFilters,
    featureToggles,
    toggleFeature
  };
};