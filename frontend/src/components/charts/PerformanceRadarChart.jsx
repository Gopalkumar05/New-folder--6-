// // components/charts/PerformanceRadarChart.jsx
// import React from 'react';
// import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, Tooltip, ResponsiveContainer } from 'recharts';

// const PerformanceRadarChart = ({ data }) => {
//   return (
//     <ResponsiveContainer width="100%" height={300}>
//       <RadarChart outerRadius={90} data={data}>
//         <PolarGrid />
//         <PolarAngleAxis dataKey="department" />
//         <PolarRadiusAxis angle={30} domain={[0, 100]} />
//         <Radar name="Attendance" dataKey="attendance" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
//         <Radar name="Productivity" dataKey="productivity" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
//         <Radar name="Satisfaction" dataKey="satisfaction" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.3} />
//         <Legend />
//         <Tooltip />
//       </RadarChart>
//     </ResponsiveContainer>
//   );
// };

// export default PerformanceRadarChart;

// components/charts/PerformanceRadarChart.jsx



import React from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, Tooltip, ResponsiveContainer } from 'recharts';

const PerformanceRadarChart = ({ data, darkMode = false }) => {
  const colors = {
    text: darkMode ? '#f3f4f6' : '#111827',
    textSecondary: darkMode ? '#9ca3af' : '#6b7280',
    grid: darkMode ? '#4b5563' : '#e5e7eb'
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart outerRadius={90} data={data}>
        <PolarGrid stroke={colors.grid} />
        <PolarAngleAxis dataKey="department" tick={{ fill: colors.text, fontSize: 12 }} />
        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: colors.textSecondary, fontSize: 10 }} />
        <Radar name="Attendance" dataKey="attendance" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
        <Radar name="Productivity" dataKey="productivity" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
        <Radar name="Satisfaction" dataKey="satisfaction" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.3} />
        <Legend wrapperStyle={{ color: colors.text }} />
        <Tooltip 
          contentStyle={{ 
            background: darkMode ? '#1f2937' : '#ffffff',
            border: `1px solid ${darkMode ? '#4b5563' : '#e5e7eb'}`,
            color: colors.text
          }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
};

export default PerformanceRadarChart;