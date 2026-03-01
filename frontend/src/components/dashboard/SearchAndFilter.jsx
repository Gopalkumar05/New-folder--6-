// components/SearchAndFilter.jsx
import React from 'react';
import { Search, Filter, X } from 'lucide-react';
import { DEPARTMENTS, ATTENDANCE_TYPES, EMPLOYEE_STATUS } from '../../constants/index';

const SearchAndFilter = ({
  searchTerm,
  onSearchChange,
  selectedDepartment,
  onDepartmentChange,
  filters,
  onFilterChange,
  onResetFilters
}) => {
  const [showFilters, setShowFilters] = React.useState(false);

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search by name, code or email..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
        </div>
        
        <div className="flex gap-2">
          <select
            value={selectedDepartment}
            onChange={(e) => onDepartmentChange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white min-w-[140px]"
          >
            <option>All Departments</option>
            {DEPARTMENTS.map(dept => (
              <option key={dept}>{dept}</option>
            ))}
          </select>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ${
              showFilters ? 'bg-blue-50 border-blue-300' : ''
            }`}
          >
            <Filter className="w-4 h-4 text-gray-500" />
          </button>
          
          {(searchTerm || selectedDepartment !== 'All Departments' || 
            filters.status !== 'All' || filters.attendanceType !== 'All') && (
            <button
              onClick={onResetFilters}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-500"
              title="Reset filters"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {showFilters && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-gray-50 rounded-lg animate-fadeIn">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Status</label>
            <select
              value={filters.status}
              onChange={(e) => onFilterChange('status', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
            >
              <option value="All">All Status</option>
              {Object.values(EMPLOYEE_STATUS).map(status => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-xs text-gray-500 mb-1">Attendance Type</label>
            <select
              value={filters.attendanceType}
              onChange={(e) => onFilterChange('attendanceType', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
            >
              <option value="All">All Types</option>
              {Object.values(ATTENDANCE_TYPES).map(type => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchAndFilter;