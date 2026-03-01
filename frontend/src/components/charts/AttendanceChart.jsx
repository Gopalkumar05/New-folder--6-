// // components/charts/AttendanceChart.jsx
// import React from 'react';
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// const AttendanceChart = ({ data }) => {
//   return (
//     <ResponsiveContainer width="100%" height={300}>
//       <BarChart data={data}>
//         <CartesianGrid strokeDasharray="3 3" />
//         <XAxis dataKey="day" />
//         <YAxis />
//         <Tooltip />
//         <Legend />
//         <Bar dataKey="P" fill="#EF4444" name="Present" />
//         <Bar dataKey="LP" fill="#10B981" name="Late Present" />
//         <Bar dataKey="A" fill="#3B82F6" name="Absent" />
//         <Bar dataKey="L" fill="#8B5CF6" name="Leave" />
//         <Bar dataKey="T" fill="#EC4899" name="Tour" />
//         <Bar dataKey="H" fill="#14B8A6" name="Holiday" />
//         <Bar dataKey="WH" fill="#6B7280" name="Weekend" />
//       </BarChart>
//     </ResponsiveContainer>
//   );
// };

// export default AttendanceChart;




// import React from 'react';
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// const AttendanceChart = ({ data, darkMode }) => {
//   return (
//     <ResponsiveContainer width="100%" height={300}>
//       <BarChart data={data} layout="horizontal">
//         <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
//         <XAxis 
//           dataKey="day" 
//           stroke={darkMode ? '#9CA3AF' : '#4B5563'}
//           tick={{ fill: darkMode ? '#9CA3AF' : '#4B5563' }}
//           angle={-45}
//           textAnchor="end"
//           height={60}
//         />
//         <YAxis 
//           stroke={darkMode ? '#9CA3AF' : '#4B5563'}
//           tick={{ fill: darkMode ? '#9CA3AF' : '#4B5563' }}
//         />
//         <Tooltip 
//           contentStyle={{ 
//             backgroundColor: darkMode ? '#1F2937' : '#FFFFFF',
//             borderColor: darkMode ? '#374151' : '#E5E7EB',
//             color: darkMode ? '#FFFFFF' : '#000000'
//           }}
//         />
//         <Legend 
//           wrapperStyle={{ 
//             color: darkMode ? '#FFFFFF' : '#000000',
//             display: 'flex',
//             flexWrap: 'wrap',
//             justifyContent: 'center'
//           }} 
//         />
//         <Bar dataKey="P" fill="#EF4444" name="Present" />
//         <Bar dataKey="LP" fill="#10B981" name="Late Present" />
//         <Bar dataKey="A" fill="#3B82F6" name="Absent" />
//         <Bar dataKey="L" fill="#8B5CF6" name="Leave" />
//         <Bar dataKey="T" fill="#EC4899" name="Tour" />
//         <Bar dataKey="H" fill="#14B8A6" name="Holiday" />
//         <Bar dataKey="WH" fill="#6B7280" name="Weekend" />
//       </BarChart>
//     </ResponsiveContainer>
//   );
// };

// export default AttendanceChart;

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AttendanceChart = ({ data, darkMode }) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data} layout="vertical" margin={{ left: 60, right: 20, top: 20, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
        <XAxis 
          type="number"
          stroke={darkMode ? '#9CA3AF' : '#4B5563'}
          tick={{ fill: darkMode ? '#9CA3AF' : '#4B5563' }}
        />
        <YAxis 
          type="category"
          dataKey="day"
          stroke={darkMode ? '#9CA3AF' : '#4B5563'}
          tick={{ fill: darkMode ? '#9CA3AF' : '#4B5563' }}
          width={80}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: darkMode ? '#1F2937' : '#FFFFFF',
            borderColor: darkMode ? '#374151' : '#E5E7EB',
            color: darkMode ? '#FFFFFF' : '#000000'
          }}
        />
        <Legend 
          wrapperStyle={{ 
            color: darkMode ? '#FFFFFF' : '#000000',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }} 
        />
        <Bar dataKey="P" fill="#EF4444" name="Present" />
        <Bar dataKey="LP" fill="#10B981" name="Late Present" />
        <Bar dataKey="A" fill="#3B82F6" name="Absent" />
        <Bar dataKey="L" fill="#8B5CF6" name="Leave" />
        <Bar dataKey="T" fill="#EC4899" name="Tour" />
        <Bar dataKey="H" fill="#14B8A6" name="Holiday" />
        <Bar dataKey="WH" fill="#6B7280" name="Weekend" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default AttendanceChart;

// import React from 'react';
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// const AttendanceChart = ({ data, darkMode }) => {
//   return (
//     <ResponsiveContainer width="100%" height={400}>
//       <BarChart 
//         data={data} 
//         layout="vertical"
//         margin={{ top: 20, right: 30, left: 60, bottom: 20 }}
//       >
//         <CartesianGrid 
//           strokeDasharray="3 3" 
//           stroke={darkMode ? '#374151' : '#e5e7eb'} 
//           horizontal={true}
//           vertical={false}
//         />
//         <XAxis 
//           type="number"
//           stroke={darkMode ? '#9CA3AF' : '#4B5563'}
//           tick={{ fill: darkMode ? '#9CA3AF' : '#4B5563' }}
//           domain={[0, 'dataMax']}
//         />
//         <YAxis 
//           type="category"
//           dataKey="day" 
//           stroke={darkMode ? '#9CA3AF' : '#4B5563'}
//           tick={{ fill: darkMode ? '#9CA3AF' : '#4B5563', fontSize: 12 }}
//           width={80}
//         />
//         <Tooltip 
//           contentStyle={{ 
//             backgroundColor: darkMode ? '#1F2937' : '#FFFFFF',
//             borderColor: darkMode ? '#374151' : '#E5E7EB',
//             color: darkMode ? '#FFFFFF' : '#000000'
//           }}
//           formatter={(value, name) => {
//             const names = {
//               'P': 'Present',
//               'LP': 'Late Present',
//               'A': 'Absent',
//               'L': 'Leave',
//               'T': 'Tour',
//               'H': 'Holiday',
//               'WH': 'Weekend'
//             };
//             return [value, names[name] || name];
//           }}
//         />
//         <Legend 
//           wrapperStyle={{ 
//             color: darkMode ? '#FFFFFF' : '#000000',
//             display: 'flex',
//             flexWrap: 'wrap',
//             justifyContent: 'center',
//             paddingTop: '10px'
//           }}
//           formatter={(value) => {
//             const names = {
//               'P': 'Present',
//               'LP': 'Late Present',
//               'A': 'Absent',
//               'L': 'Leave',
//               'T': 'Tour',
//               'H': 'Holiday',
//               'WH': 'Weekend'
//             };
//             return names[value] || value;
//           }}
//         />
//         <Bar 
//           dataKey="P" 
//           stackId="a" 
//           fill="#EF4444" 
//           name="Present"
//           radius={[0, 0, 0, 0]}
//         />
//         <Bar 
//           dataKey="LP" 
//           stackId="a" 
//           fill="#10B981" 
//           name="Late Present"
//           radius={[0, 0, 0, 0]}
//         />
//         <Bar 
//           dataKey="A" 
//           stackId="a" 
//           fill="#3B82F6" 
//           name="Absent"
//           radius={[0, 0, 0, 0]}
//         />
//         <Bar 
//           dataKey="L" 
//           stackId="a" 
//           fill="#8B5CF6" 
//           name="Leave"
//           radius={[0, 0, 0, 0]}
//         />
//         <Bar 
//           dataKey="T" 
//           stackId="a" 
//           fill="#EC4899" 
//           name="Tour"
//           radius={[0, 0, 0, 0]}
//         />
//         <Bar 
//           dataKey="H" 
//           stackId="a" 
//           fill="#14B8A6" 
//           name="Holiday"
//           radius={[0, 0, 0, 0]}
//         />
//         <Bar 
//           dataKey="WH" 
//           stackId="a" 
//           fill="#6B7280" 
//           name="Weekend"
//           radius={[0, 4, 4, 0]}
//         />
//       </BarChart>
//     </ResponsiveContainer>
//   );
// };

// export default AttendanceChart;