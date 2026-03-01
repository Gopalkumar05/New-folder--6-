// utils/dataGenerator.js
import { 
  FIRST_NAMES, LAST_NAMES, DEPARTMENTS, DESIGNATIONS, CITIES,
  ATTENDANCE_TYPES, EMPLOYEE_STATUS, MONTHS
} from '../constants/index';

export const generateEmployees = (count = 500) => {
  const employees = [];

  for (let i = 1; i <= count; i++) {
    const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
    const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
    const dept = DEPARTMENTS[Math.floor(Math.random() * DEPARTMENTS.length)];
    const deptDesignations = DESIGNATIONS[dept] || DESIGNATIONS['IT'];
    
    const joiningDate = new Date(
      2018 + Math.floor(Math.random() * 7),
      Math.floor(Math.random() * 12),
      Math.floor(Math.random() * 28) + 1
    );
    
    const birthDate = new Date(
      1980 + Math.floor(Math.random() * 25),
      Math.floor(Math.random() * 12),
      Math.floor(Math.random() * 28) + 1
    );
    
    const anniversaryDate = new Date(
      joiningDate.getFullYear() + 1,
      joiningDate.getMonth(),
      joiningDate.getDate()
    );

    // Generate attendance for current month
    const totalDays = 30;
    const present = Math.floor(Math.random() * (totalDays - 10)) + 20;
    const late = Math.floor(Math.random() * 5);
    const absent = Math.floor(Math.random() * 3);
    const leave = Math.floor(Math.random() * 4);
    const tour = Math.floor(Math.random() * 3);
    const holiday = Math.floor(Math.random() * 2);
    const weeklyOff = 4;

    employees.push({
      id: i,
      empCode: `PSIL${String(i).padStart(4, '0')}`,
      name: `${firstName} ${lastName}`,
      department: dept,
      designation: deptDesignations[Math.floor(Math.random() * deptDesignations.length)],
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@pezzi.com`,
      phone: `+91 9${Math.floor(Math.random() * 1000000000).toString().padStart(9, '0')}`,
      city: CITIES[Math.floor(Math.random() * CITIES.length)],
      joiningDate: joiningDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      birthDate: birthDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }),
      anniversaryDate: anniversaryDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      attendanceType: ATTENDANCE_TYPES[Object.keys(ATTENDANCE_TYPES)[Math.floor(Math.random() * 3)]],
      status: Math.random() > 0.1 ? EMPLOYEE_STATUS.ACTIVE : EMPLOYEE_STATUS.INACTIVE,
      salary: 30000 + Math.floor(Math.random() * 170000),
      attendance: {
        present,
        late,
        absent,
        leave,
        tour,
        holiday,
        weeklyOff
      },
      performance: {
        rating: (Math.random() * 2 + 3).toFixed(1),
        projects: Math.floor(Math.random() * 8) + 2,
        tasksCompleted: Math.floor(Math.random() * 50) + 30
      }
    });
  }
  return employees;
};

export const generateLast7DaysAttendance = (activeUsers) => {
  const data = [];
  const today = new Date();
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    data.push({
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      date: date.toLocaleDateString('en-GB'),
      P: Math.floor(activeUsers * (0.7 + Math.random() * 0.2)),
      LP: Math.floor(activeUsers * (0.1 + Math.random() * 0.1)),
      A: Math.floor(activeUsers * (0.05 + Math.random() * 0.05)),
      L: Math.floor(activeUsers * (0.03 + Math.random() * 0.03)),
      T: Math.floor(activeUsers * (0.02 + Math.random() * 0.02)),
      H: Math.floor(activeUsers * (0.01 + Math.random() * 0.02)),
      WH: 0
    });
  }
  return data;
};

export const generateMonthlyTrend = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentMonth = new Date().getMonth();
  
  return months.slice(0, currentMonth + 1).map(month => ({
    month,
    attendance: 75 + Math.floor(Math.random() * 20),
    late: 5 + Math.floor(Math.random() * 15),
    absent: 2 + Math.floor(Math.random() * 8),
    overtime: 15 + Math.floor(Math.random() * 35)
  }));
};

export const generateDepartmentPerformance = (departmentData) => {
  return departmentData.map(d => ({
    department: d.name,
    attendance: 70 + Math.floor(Math.random() * 25),
    productivity: 65 + Math.floor(Math.random() * 30),
    satisfaction: 60 + Math.floor(Math.random() * 35)
  }));
};

// export const generateRecentPunches = (employees, count = 20) => {
//   return employees
//     .filter(e => e.status === EMPLOYEE_STATUS.ACTIVE)
//     .sort(() => 0.5 - Math.random())
//     .slice(0, count)
//     .map(e => ({
//       time: `${String(Math.floor(Math.random() * 8) + 8).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
//       empCode: e.empCode,
//       name: e.name,
//       type: e.attendanceType,
//       department: e.department
//     }))
//     .sort((a, b) => b.time.localeCompare(a.time));
// };


export const generateRecentPunches = (employees, count = 20) => {
  // Early return if no employees
  if (!employees || employees.length === 0) return [];
  
  // Pre-filter active employees once
  const activeEmployees = employees.filter(e => e.status === EMPLOYEE_STATUS.ACTIVE);
  
  // If no active employees, return empty array
  if (activeEmployees.length === 0) return [];
  
  // Use Fisher-Yates shuffle for better performance (O(n) instead of O(n log n))
  const shuffled = [...activeEmployees];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  // Take only what we need
  const selected = shuffled.slice(0, Math.min(count, shuffled.length));
  
  // Generate current time once for consistency
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  
  // Generate punches with realistic times (last 2 hours)
  const punches = selected.map((e, index) => {
    // Generate time within last 2 hours, more recent for first items
    const hourOffset = Math.floor(index / 5); // Each 5 items are 1 hour apart
    const minuteOffset = Math.floor(Math.random() * 60);
    
    let hour = currentHour - hourOffset;
    let minute = currentMinute - minuteOffset;
    
    // Handle negative minutes
    if (minute < 0) {
      minute += 60;
      hour -= 1;
    }
    
    // Handle negative hours (wrap to previous day - keep times realistic)
    if (hour < 8) hour = 8 + Math.floor(Math.random() * 4); // Between 8 AM and 12 PM
    if (hour > 20) hour = 20 - Math.floor(Math.random() * 4); // Between 4 PM and 8 PM
    
    const formattedHour = hour.toString().padStart(2, '0');
    const formattedMinute = minute.toString().padStart(2, '0');
    
    return {
      id: `${e.empCode}-${Date.now()}-${index}`,
      time: `${formattedHour}:${formattedMinute}`,
      empCode: e.empCode,
      name: e.name,
      type: e.attendanceType,
      department: e.department,
      timestamp: now.getTime() - (hourOffset * 3600000) - (minuteOffset * 60000)
    };
  });
  
  // Sort by timestamp (most recent first)
  return punches.sort((a, b) => b.timestamp - a.timestamp);
};

// Even faster version for high-frequency updates (caches some calculations)
export const generateRecentPunchesFast = (() => {
  const timeCache = new Map();
  const CACHE_SIZE = 100;
  
  return (employees, count = 20) => {
    if (!employees || employees.length === 0) return [];
    
    const activeEmployees = employees.filter(e => e.status === EMPLOYEE_STATUS.ACTIVE);
    if (activeEmployees.length === 0) return [];
    
    // Use cached random indices for better performance
    const indices = [];
    const maxIndex = activeEmployees.length - 1;
    const targetCount = Math.min(count, activeEmployees.length);
    
    while (indices.length < targetCount) {
      const randomIndex = Math.floor(Math.random() * maxIndex);
      if (!indices.includes(randomIndex)) {
        indices.push(randomIndex);
      }
    }
    
    const now = Date.now();
    const punches = [];
    
    for (let i = 0; i < indices.length; i++) {
      const employee = activeEmployees[indices[i]];
      
      // Generate or get cached time
      let timeStr;
      const cacheKey = `${i}-${Math.floor(now / 60000)}`; // Change every minute
      
      if (timeCache.has(cacheKey)) {
        timeStr = timeCache.get(cacheKey);
      } else {
        const hour = 8 + Math.floor(Math.random() * 12);
        const minute = Math.floor(Math.random() * 60);
        timeStr = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        
        // Manage cache size
        timeCache.set(cacheKey, timeStr);
        if (timeCache.size > CACHE_SIZE) {
          const firstKey = timeCache.keys().next().value;
          timeCache.delete(firstKey);
        }
      }
      
      punches.push({
        id: `${employee.empCode}-${now}-${i}`,
        time: timeStr,
        empCode: employee.empCode,
        name: employee.name,
        type: employee.attendanceType,
        department: employee.department,
        timestamp: now - (i * 300000) // Each punch 5 minutes apart
      });
    }
    
    return punches.sort((a, b) => b.timestamp - a.timestamp);
  };
})();

export const generateLeaveRequests = (employees, count = 5) => {
  const currentMonth = new Date().getMonth();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const leaveTypes = ['CL', 'ML', 'PL', 'LWP'];
  const statuses = ['Pending', 'Approved', 'Rejected'];
  
  return employees
    .filter(() => Math.random() > 0.7)
    .slice(0, count)
    .map(e => {
      const fromDay = Math.floor(Math.random() * 20) + 1;
      const toDay = fromDay + Math.floor(Math.random() * 3);
      return {
        id: Math.random().toString(36).substr(2, 9),
        days: (toDay - fromDay + 1).toFixed(1),
        type: leaveTypes[Math.floor(Math.random() * leaveTypes.length)],
        applicant: e.name,
        dept: e.department,
        from: `${fromDay} ${months[currentMonth]}`,
        to: `${toDay} ${months[currentMonth]}`,
        status: statuses[Math.floor(Math.random() * statuses.length)]
      };
    });
};

export const calculateAttendanceStats = (employees) => {
  const totalEmployees = employees.length;
  const activeUsers = employees.filter(e => e.status === EMPLOYEE_STATUS.ACTIVE).length;
  
  return {
    totalEmployees,
    activeUsers,
    todayAttendance: {
      onTime: Math.floor(activeUsers * 0.65),
      late: Math.floor(activeUsers * 0.15),
      absent: Math.floor(activeUsers * 0.08),
      leave: Math.floor(activeUsers * 0.07),
      tour: Math.floor(activeUsers * 0.03),
      holiday: Math.floor(activeUsers * 0.02),
      weeklyOff: 0
    }
  };
};

export const getDepartmentDistribution = (employees) => {
  const deptCount = {};
  employees.forEach(e => {
    deptCount[e.department] = (deptCount[e.department] || 0) + 1;
  });
  
  return Object.keys(deptCount).map(dept => ({
    name: dept,
    employees: deptCount[dept],
    color: `hsl(${Math.random() * 360}, 70%, 50%)`
  }));
};

export const getAttendanceTypeData = (employees) => {
  return Object.values(ATTENDANCE_TYPES).map(type => ({
    name: type,
    value: employees.filter(e => e.attendanceType === type).length,
    color: type === ATTENDANCE_TYPES.BIOMETRIC ? '#3B82F6' : 
           type === ATTENDANCE_TYPES.MOBILE ? '#10B981' : '#F59E0B'
  }));
};

export const getBirthdaysThisMonth = (employees, limit = 40) => {
  const currentMonth = new Date().getMonth();
  
  return employees
    .filter(e => {
      const birthMonth = new Date(e.birthDate.split(' ')[1] + ' 1, 2000').getMonth();
      return birthMonth === currentMonth;
    })
    .slice(0, limit)
    .map(e => ({
      date: e.birthDate,
      empCode: e.empCode,
      name: e.name,
      department: e.department
    }))
    .sort((a, b) => {
      const dayA = parseInt(a.date.split(' ')[0]);
      const dayB = parseInt(b.date.split(' ')[0]);
      return dayA - dayB;
    });
};

export const getAnniversariesThisMonth = (employees, limit = 20) => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  return employees
    .filter(e => {
      const anniMonth = new Date(e.anniversaryDate.split(' ')[1] + ' 1, 2000').getMonth();
      return anniMonth === currentMonth;
    })
    .slice(0, limit)
    .map(e => {
      const anniYear = parseInt(e.anniversaryDate.split(' ')[2]);
      return {
        date: e.anniversaryDate,
        empCode: e.empCode,
        name: e.name,
        department: e.department,
        years: currentYear - anniYear
      };
    })
    .sort((a, b) => {
      const dayA = parseInt(a.date.split(' ')[0]);
      const dayB = parseInt(b.date.split(' ')[0]);
      return dayA - dayB;
    });
};