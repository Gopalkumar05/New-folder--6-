

// import React, { useState } from 'react';
// import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Sector } from 'recharts';

// const TrendComposedChart = ({ data, darkMode = false }) => {
//   const [activeIndex, setActiveIndex] = useState(0);

//   // Sample data if no data provided
//   const sampleData = [
//     { month: 'Jan', attendance: 92, overtime: 45, late: 12, trend: 88 },
//     { month: 'Feb', attendance: 88, overtime: 52, late: 18, trend: 85 },
//     { month: 'Mar', attendance: 95, overtime: 38, late: 8, trend: 92 },
//     { month: 'Apr', attendance: 86, overtime: 58, late: 22, trend: 82 },
//     { month: 'May', attendance: 90, overtime: 42, late: 14, trend: 87 },
//     { month: 'Jun', attendance: 93, overtime: 48, late: 10, trend: 90 },
//     { month: 'Jul', attendance: 89, overtime: 55, late: 16, trend: 86 }
//   ];

//   const chartData = data || sampleData;

//   // Dark mode colors
//   const colors = {
//     attendance: '#3B82F6',
//     overtime: '#F59E0B',
//     late: '#EF4444',
//     trend: '#10B981',
//     text: darkMode ? '#f3f4f6' : '#111827',
//     textSecondary: darkMode ? '#9ca3af' : '#6b7280',
//     bg: darkMode ? '#1f2937' : '#ffffff',
//     border: darkMode ? '#374151' : '#e5e7eb'
//   };

//   // Prepare data for sunburst - Hierarchical structure
//   const prepareSunburstData = () => {
//     const totalAttendance = chartData.reduce((sum, item) => sum + item.attendance, 0);
//     const totalOvertime = chartData.reduce((sum, item) => sum + item.overtime, 0);
//     const totalLate = chartData.reduce((sum, item) => sum + item.late, 0);

//     return [
//       {
//         name: 'Attendance',
//         value: totalAttendance,
//         color: colors.attendance,
//         children: chartData.map(item => ({
//           name: item.month,
//           value: item.attendance,
//           color: colors.attendance,
//           parent: 'Attendance'
//         }))
//       },
//       {
//         name: 'Overtime',
//         value: totalOvertime,
//         color: colors.overtime,
//         children: chartData.map(item => ({
//           name: item.month,
//           value: item.overtime,
//           color: colors.overtime,
//           parent: 'Overtime'
//         }))
//       },
//       {
//         name: 'Late',
//         value: totalLate,
//         color: colors.late,
//         children: chartData.map(item => ({
//           name: item.month,
//           value: item.late,
//           color: colors.late,
//           parent: 'Late'
//         }))
//       }
//     ];
//   };

//   const sunburstData = prepareSunburstData();

//   // Flatten data for pie chart (Recharts doesn't directly support nested pies)
//   const getRingData = (level) => {
//     if (level === 'outer') {
//       // Outer ring - months data
//       return chartData.flatMap(item => [
//         { name: `${item.month} - Attendance`, value: item.attendance, color: colors.attendance, category: 'Attendance' },
//         { name: `${item.month} - Overtime`, value: item.overtime, color: colors.overtime, category: 'Overtime' },
//         { name: `${item.month} - Late`, value: item.late, color: colors.late, category: 'Late' }
//       ]);
//     } else {
//       // Inner ring - categories
//       return [
//         { name: 'Attendance', value: chartData.reduce((sum, item) => sum + item.attendance, 0), color: colors.attendance },
//         { name: 'Overtime', value: chartData.reduce((sum, item) => sum + item.overtime, 0), color: colors.overtime },
//         { name: 'Late', value: chartData.reduce((sum, item) => sum + item.late, 0), color: colors.late }
//       ];
//     }
//   };

//   const outerRingData = getRingData('outer');
//   const innerRingData = getRingData('inner');

//   // Custom active shape
//   const renderActiveShape = (props) => {
//     const RADIAN = Math.PI / 180;
//     const { cx, cy, midAngle, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;
    
//     const sin = Math.sin(-RADIAN * midAngle);
//     const cos = Math.cos(-RADIAN * midAngle);
//     const sx = cx + (outerRadius + 10) * cos;
//     const sy = cy + (outerRadius + 10) * sin;
//     const mx = cx + (outerRadius + 30) * cos;
//     const my = cy + (outerRadius + 30) * sin;
//     const ex = mx + (cos >= 0 ? 1 : -1) * 22;
//     const ey = my;
//     const textAnchor = cos >= 0 ? 'start' : 'end';

//     return (
//       <g>
//         <Sector
//           cx={cx}
//           cy={cy}
//           innerRadius={innerRadius}
//           outerRadius={outerRadius}
//           startAngle={startAngle}
//           endAngle={endAngle}
//           fill={fill}
//           stroke={darkMode ? '#374151' : '#fff'}
//           strokeWidth={2}
//         />
//         <Sector
//           cx={cx}
//           cy={cy}
//           startAngle={startAngle}
//           endAngle={endAngle}
//           innerRadius={outerRadius + 6}
//           outerRadius={outerRadius + 10}
//           fill={fill}
//           stroke={darkMode ? '#374151' : '#fff'}
//         />
//         <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={fill} fill="none" strokeWidth={2} />
//         <circle cx={ex} cy={ey} r={3} fill={fill} stroke={darkMode ? '#1f2937' : '#fff'} />
//         <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey - 8} textAnchor={textAnchor} fill={colors.text} fontSize={12}>
//           {payload.name}
//         </text>
//         <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey + 8} textAnchor={textAnchor} fill={colors.textSecondary} fontSize={11}>
//           {`${value}`}
//         </text>
//         <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey + 22} textAnchor={textAnchor} fill="#10B981" fontSize={10}>
//           {`${(percent * 100).toFixed(1)}%`}
//         </text>
//       </g>
//     );
//   };

//   // Custom Tooltip
//   const CustomTooltip = ({ active, payload }) => {
//     if (active && payload && payload.length) {
//       return (
//         <div className={`p-3 rounded-lg shadow-lg border ${
//           darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
//         }`}>
//           <p className={`text-xs font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//             {payload[0].name}
//           </p>
//           <p className={`text-sm font-bold mt-1`} style={{ color: payload[0].color }}>
//             Value: {payload[0].value}
//           </p>
//           {payload[0].payload.percent && (
//             <p className="text-xs text-green-500 mt-1">
//               {(payload[0].payload.percent * 100).toFixed(1)}% of total
//             </p>
//           )}
//         </div>
//       );
//     }
//     return null;
//   };

//   // Calculate total
//   const totalValue = innerRingData.reduce((sum, item) => sum + item.value, 0);

//   return (
//     <div className="relative w-full h-full">
//       <ResponsiveContainer width="100%" height="100%">
//         <PieChart>
//           {/* Outer Ring - Monthly breakdown */}
//           <Pie
//             activeIndex={activeIndex}
//             activeShape={renderActiveShape}
//             data={outerRingData}
//             cx="50%"
//             cy="50%"
//             innerRadius={100}
//             outerRadius={150}
//             dataKey="value"
//             onMouseEnter={(_, index) => setActiveIndex(index)}
//           >
//             {outerRingData.map((entry, index) => (
//               <Cell 
//                 key={`outer-${index}`} 
//                 fill={entry.color}
//                 stroke={darkMode ? '#374151' : '#fff'}
//                 strokeWidth={2}
//               />
//             ))}
//           </Pie>

//           {/* Inner Ring - Categories */}
//           <Pie
//             data={innerRingData}
//             cx="50%"
//             cy="50%"
//             innerRadius={40}
//             outerRadius={90}
//             dataKey="value"
//           >
//             {innerRingData.map((entry, index) => (
//               <Cell 
//                 key={`inner-${index}`} 
//                 fill={entry.color}
//                 stroke={darkMode ? '#374151' : '#fff'}
//                 strokeWidth={2}
//               />
//             ))}
//           </Pie>

//           <Tooltip content={<CustomTooltip />} />
//         </PieChart>
//       </ResponsiveContainer>

//       {/* Center Text */}
//       <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
//         w-20 h-20 sm:w-24 sm:h-24 rounded-full flex flex-col items-center justify-center
//         border-2 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}
//         shadow-lg z-10`}
//       >
//         <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total</span>
//         <span className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//           {totalValue}
//         </span>
//         <span className={`text-[10px] ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Hours</span>
//       </div>

//       {/* Legend */}
//       <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-wrap justify-center gap-4">
//         {innerRingData.map((item, index) => (
//           <div key={index} className="flex items-center space-x-1">
//             <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
//             <span className={`text-[10px] ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
//               {item.name}
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default TrendComposedChart;


// import React, { useState, useEffect, useRef } from 'react';
// import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Sector } from 'recharts';

// const TrendComposedChart = ({ data, darkMode = false }) => {
//   const [activeIndex, setActiveIndex] = useState(null);
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [chartDimensions, setChartDimensions] = useState({ width: 0, height: 0 });
//   const chartContainerRef = useRef(null);

//   // Sample data if no data provided
//   const sampleData = [
//     { month: 'Jan', attendance: 92, overtime: 45, late: 12, trend: 88 },
//     { month: 'Feb', attendance: 88, overtime: 52, late: 18, trend: 85 },
//     { month: 'Mar', attendance: 95, overtime: 38, late: 8, trend: 92 },
//     { month: 'Apr', attendance: 86, overtime: 58, late: 22, trend: 82 },
//     { month: 'May', attendance: 90, overtime: 42, late: 14, trend: 87 },
//     { month: 'Jun', attendance: 93, overtime: 48, late: 10, trend: 90 },
//     { month: 'Jul', attendance: 89, overtime: 55, late: 16, trend: 86 }
//   ];

//   const chartData = data || sampleData;

//   // Responsive chart sizing based on container dimensions
//   useEffect(() => {
//     const updateDimensions = () => {
//       if (chartContainerRef.current) {
//         const { width, height } = chartContainerRef.current.getBoundingClientRect();
//         setChartDimensions({ width, height });
//       }
//     };

//     updateDimensions();
//     window.addEventListener('resize', updateDimensions);
    
//     const observer = new ResizeObserver(updateDimensions);
//     if (chartContainerRef.current) {
//       observer.observe(chartContainerRef.current);
//     }

//     return () => {
//       window.removeEventListener('resize', updateDimensions);
//       observer.disconnect();
//     };
//   }, []);

//   // Calculate dynamic radii based on container size
//   const getRadii = () => {
//     const minDimension = Math.min(chartDimensions.width, chartDimensions.height - 60);
    
//     if (minDimension < 300) {
//       return {
//         outer: minDimension * 0.4,
//         inner: minDimension * 0.25,
//         center: minDimension * 0.2
//       };
//     } else if (minDimension < 400) {
//       return {
//         outer: minDimension * 0.38,
//         inner: minDimension * 0.24,
//         center: minDimension * 0.18
//       };
//     } else {
//       return {
//         outer: minDimension * 0.35,
//         inner: minDimension * 0.22,
//         center: minDimension * 0.16
//       };
//     }
//   };

//   const radii = getRadii();

//   // Modern color palette
//   const colors = {
//     attendance: {
//       main: '#6366F1',
//       light: '#8183F4',
//       lighter: '#A5B4FC',
//       gradient: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)'
//     },
//     overtime: {
//       main: '#F59E0B',
//       light: '#F7B23B',
//       lighter: '#FCD34D',
//       gradient: 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)'
//     },
//     late: {
//       main: '#EF4444',
//       light: '#F26868',
//       lighter: '#FCA5A5',
//       gradient: 'linear-gradient(135deg, #EF4444 0%, #EC4899 100%)'
//     },
//     text: darkMode ? '#F9FAFB' : '#111827',
//     textSecondary: darkMode ? '#9CA3AF' : '#6B7280',
//     textMuted: darkMode ? '#6B7280' : '#9CA3AF',
//     bg: darkMode ? '#111827' : '#FFFFFF',
//     cardBg: darkMode ? '#1F2937' : '#F9FAFB',
//     border: darkMode ? '#374151' : '#E5E7EB'
//   };

//   // Prepare enhanced data structure with better percentages
//   const prepareEnhancedData = () => {
//     const categories = ['attendance', 'overtime', 'late'];
    
//     // Calculate totals and percentages
//     const totals = categories.reduce((acc, category) => ({
//       ...acc,
//       [category]: chartData.reduce((sum, item) => sum + item[category], 0)
//     }), {});

//     const grandTotal = Object.values(totals).reduce((a, b) => a + b, 0);

//     // Create hierarchical data with metadata
//     const categoryData = categories.map(category => ({
//       name: category.charAt(0).toUpperCase() + category.slice(1),
//       key: category,
//       value: totals[category],
//       percentage: ((totals[category] / grandTotal) * 100).toFixed(1),
//       color: colors[category].main,
//       lightColor: colors[category].light,
//       gradient: colors[category].gradient,
//       children: chartData.map(item => ({
//         name: item.month,
//         fullName: `${item.month} ${category}`,
//         value: item[category],
//         percentage: ((item[category] / totals[category]) * 100).toFixed(1),
//         totalPercentage: ((item[category] / grandTotal) * 100).toFixed(1),
//         category: category,
//         month: item.month,
//         color: colors[category].light,
//         trend: item.trend
//       }))
//     }));

//     // Calculate month-wise totals for additional insights
//     const monthTotals = chartData.map(item => ({
//       month: item.month,
//       total: item.attendance + item.overtime + item.late,
//       attendance: item.attendance,
//       overtime: item.overtime,
//       late: item.late,
//       trend: item.trend
//     }));

//     return { categoryData, grandTotal, monthTotals };
//   };

//   const { categoryData, grandTotal, monthTotals } = prepareEnhancedData();

//   // Flatten data for visualization
//   const getVisualizationData = () => {
//     // Inner ring - categories
//     const innerRing = categoryData.map(cat => ({
//       ...cat,
//       id: `cat-${cat.key}`,
//       isCategory: true
//     }));

//     // Outer ring - monthly breakdown (simplified for better visibility)
//     const outerRing = categoryData.flatMap(cat =>
//       cat.children.map(child => ({
//         ...child,
//         id: `month-${cat.key}-${child.month}`,
//         parentCategory: cat.key,
//         parentValue: cat.value,
//         categoryColor: cat.color,
//         displayName: `${child.month} (${child.value})`
//       }))
//     );

//     return { innerRing, outerRing };
//   };

//   const { innerRing, outerRing } = getVisualizationData();

//   // Enhanced active shape with better positioning
//   const renderActiveShape = (props) => {
//     const RADIAN = Math.PI / 180;
//     const { 
//       cx, cy, midAngle, innerRadius, outerRadius, 
//       startAngle, endAngle, fill, payload, percent, value 
//     } = props;
    
//     const sin = Math.sin(-RADIAN * midAngle);
//     const cos = Math.cos(-RADIAN * midAngle);
    
//     // Responsive offsets
//     const isSmallScreen = chartDimensions.width < 400;
//     const offset1 = isSmallScreen ? 5 : 10;
//     const offset2 = isSmallScreen ? 15 : 25;
    
//     const sx = cx + (outerRadius + offset1) * cos;
//     const sy = cy + (outerRadius + offset1) * sin;
//     const ex = sx + (cos >= 0 ? 1 : -1) * offset2;
//     const ey = sy;

//     // Only show detailed label on larger screens
//     const showLabel = chartDimensions.width > 350;

//     return (
//       <g>
//         {/* Glow effect */}
//         <Sector
//           cx={cx}
//           cy={cy}
//           innerRadius={innerRadius - 1}
//           outerRadius={outerRadius + 3}
//           startAngle={startAngle}
//           endAngle={endAngle}
//           fill={fill}
//           opacity={0.2}
//         />
        
//         {/* Main sector */}
//         <Sector
//           cx={cx}
//           cy={cy}
//           innerRadius={innerRadius}
//           outerRadius={outerRadius}
//           startAngle={startAngle}
//           endAngle={endAngle}
//           fill={fill}
//           stroke={darkMode ? '#374151' : '#FFFFFF'}
//           strokeWidth={2}
//         />
        
//         {/* Highlight border */}
//         <Sector
//           cx={cx}
//           cy={cy}
//           innerRadius={outerRadius}
//           outerRadius={outerRadius + 2}
//           startAngle={startAngle}
//           endAngle={endAngle}
//           fill="none"
//           stroke={fill}
//           strokeWidth={1}
//           strokeOpacity={0.5}
//         />

//         {showLabel && (
//           <>
//             {/* Connection line */}
//             <path 
//               d={`M${sx},${sy}L${ex},${ey}`} 
//               stroke={fill} 
//               fill="none" 
//               strokeWidth={1.5}
//               strokeDasharray="3,3"
//             />
            
//             {/* Value indicator */}
//             <circle 
//               cx={ex} 
//               cy={ey} 
//               r={3} 
//               fill={fill} 
//               stroke={darkMode ? '#1F2937' : '#FFFFFF'} 
//               strokeWidth={1.5}
//             />
            
//             {/* Mini label */}
//             <text
//               x={ex + (cos >= 0 ? 5 : -5)}
//               y={ey - 5}
//               textAnchor={cos >= 0 ? 'start' : 'end'}
//               fill={colors.text}
//               fontSize={9}
//               fontWeight="500"
//             >
//               {payload.name}
//             </text>
//             <text
//               x={ex + (cos >= 0 ? 5 : -5)}
//               y={ey + 8}
//               textAnchor={cos >= 0 ? 'start' : 'end'}
//               fill={colors.textSecondary}
//               fontSize={8}
//             >
//               {value}
//             </text>
//           </>
//         )}
//       </g>
//     );
//   };

//   // Compact tooltip that shows all details
//   const CustomTooltip = ({ active, payload }) => {
//     if (active && payload && payload.length) {
//       const data = payload[0].payload;
      
//       return (
//         <div className={`
//           p-2 sm:p-3 rounded-lg shadow-lg
//           ${darkMode ? 'bg-gray-800' : 'bg-white'}
//           border ${darkMode ? 'border-gray-700' : 'border-gray-200'}
//           max-w-[200px]
//         `}>
//           <div className="flex items-center gap-1.5 mb-1.5">
//             <div 
//               className="w-2 h-2 rounded-full" 
//               style={{ backgroundColor: data.color || data.fill }}
//             />
//             <span className={`font-medium text-xs ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//               {data.fullName || data.name}
//             </span>
//           </div>
          
//           <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
//             <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Value:</span>
//             <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//               {data.value}
//             </span>
            
//             {data.percentage && (
//               <>
//                 <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Category:</span>
//                 <span className="font-medium text-green-500">
//                   {data.percentage}%
//                 </span>
//               </>
//             )}
            
//             {data.totalPercentage && (
//               <>
//                 <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Total:</span>
//                 <span className="font-medium text-blue-500">
//                   {data.totalPercentage}%
//                 </span>
//               </>
//             )}
            
//             {data.trend && (
//               <>
//                 <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Trend:</span>
//                 <span className="font-medium text-purple-500">
//                   {data.trend}%
//                 </span>
//               </>
//             )}
//           </div>
//         </div>
//       );
//     }
//     return null;
//   };

//   // Filter data based on selected category
//   const filteredOuterRing = selectedCategory
//     ? outerRing.filter(item => item.parentCategory === selectedCategory)
//     : outerRing;

//   // Get month totals for mini cards
//   const getMonthColor = (month) => {
//     const monthData = monthTotals.find(m => m.month === month);
//     if (!monthData) return colors.textSecondary;
    
//     if (monthData.total > 140) return colors.attendance.main;
//     if (monthData.total > 130) return colors.overtime.main;
//     return colors.late.main;
//   };

//   return (
//     <div ref={chartContainerRef} className="relative w-full h-full flex flex-col overflow-hidden">
//       {/* Mini month summary cards - scrollable horizontally if needed */}
//       <div className="flex-shrink-0 overflow-x-auto pb-2 px-2 hide-scrollbar">
//         <div className="flex gap-1.5 min-w-min">
//           {monthTotals.map((month) => (
//             <div
//               key={month.month}
//               className={`
//                 flex-shrink-0 px-2 py-1 rounded-md text-xs
//                 ${darkMode ? 'bg-gray-800/50' : 'bg-gray-50'}
//                 border ${darkMode ? 'border-gray-700' : 'border-gray-200'}
//               `}
//             >
//               <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
//                 {month.month}
//               </span>
//               <span className="ml-1.5 font-bold" style={{ color: getMonthColor(month.month) }}>
//                 {month.total}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Chart container */}
//       <div className="flex-1 relative min-h-0 w-full">
//         <ResponsiveContainer width="100%" height="100%">
//           <PieChart>
//             {/* Outer Ring - Monthly breakdown */}
//             <Pie
//               activeIndex={activeIndex}
//               activeShape={renderActiveShape}
//               data={filteredOuterRing}
//               cx="50%"
//               cy="50%"
//               innerRadius={radii.inner}
//               outerRadius={radii.outer}
//               dataKey="value"
//               onMouseEnter={(_, index) => setActiveIndex(index)}
//               onMouseLeave={() => setActiveIndex(null)}
//               animationBegin={0}
//               animationDuration={800}
//             >
//               {filteredOuterRing.map((entry, index) => (
//                 <Cell
//                   key={`outer-${index}`}
//                   fill={entry.color}
//                   stroke={darkMode ? '#374151' : '#FFFFFF'}
//                   strokeWidth={1.5}
//                   style={{
//                     filter: `drop-shadow(0 2px 4px ${entry.color}30)`,
//                     opacity: selectedCategory && entry.parentCategory !== selectedCategory ? 0.3 : 1,
//                     transition: 'opacity 0.2s'
//                   }}
//                 />
//               ))}
//             </Pie>

//             {/* Inner Ring - Categories */}
//             <Pie
//               data={innerRing}
//               cx="50%"
//               cy="50%"
//               innerRadius={radii.center}
//               outerRadius={radii.inner - 5}
//               dataKey="value"
//               animationBegin={200}
//               animationDuration={800}
//             >
//               {innerRing.map((entry, index) => (
//                 <Cell
//                   key={`inner-${index}`}
//                   fill={entry.color}
//                   stroke={darkMode ? '#374151' : '#FFFFFF'}
//                   strokeWidth={2}
//                   style={{
//                     filter: `drop-shadow(0 2px 4px ${entry.color}40)`,
//                     opacity: selectedCategory && entry.key !== selectedCategory ? 0.4 : 1,
//                     cursor: 'pointer'
//                   }}
//                   onClick={() => setSelectedCategory(
//                     selectedCategory === entry.key ? null : entry.key
//                   )}
//                 />
//               ))}
//             </Pie>

//             <Tooltip 
//               content={<CustomTooltip />}
//               cursor={{ fill: 'transparent' }}
//             />
//           </PieChart>
//         </ResponsiveContainer>

//         {/* Center decoration */}
//         <div className={`
//           absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
//           w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20
//           rounded-full flex flex-col items-center justify-center
//           backdrop-blur-sm z-10 pointer-events-none
//           ${darkMode ? 'bg-gray-800/95' : 'bg-white/95'}
//           shadow-lg border-2 ${darkMode ? 'border-gray-700' : 'border-gray-200'}
//         `}>
//           <span className={`text-[8px] sm:text-[10px] font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
//             Total
//           </span>
//           <span className={`text-xs sm:text-sm md:text-base font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//             {grandTotal}
//           </span>
//           <span className={`text-[6px] sm:text-[8px] ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
//             hrs
//           </span>
//         </div>

//         {/* Category indicators - small dots with percentages */}
//         <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex gap-3 z-10">
//           {innerRing.map((cat) => (
//             <button
//               key={cat.key}
//               onClick={() => setSelectedCategory(
//                 selectedCategory === cat.key ? null : cat.key
//               )}
//               className="flex items-center gap-1 group"
//             >
//               <div 
//                 className={`
//                   w-2 h-2 rounded-full transition-all duration-200
//                   ${selectedCategory === cat.key ? 'ring-2 ring-offset-1 dark:ring-offset-gray-900' : ''}
//                 `}
//                 style={{ 
//                   backgroundColor: cat.color,
//                   ringColor: cat.color
//                 }}
//               />
//               <span className={`
//                 text-[8px] sm:text-[10px] font-medium
//                 ${darkMode ? 'text-gray-400' : 'text-gray-600'}
//                 ${selectedCategory === cat.key ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}
//               `}>
//                 {cat.percentage}%
//               </span>
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Legend with category totals */}
//       <div className="flex-shrink-0 grid grid-cols-3 gap-1 px-2 py-1.5 border-t dark:border-gray-800">
//         {innerRing.map((cat) => (
//           <div
//             key={cat.key}
//             className={`
//               text-center px-1 py-0.5 rounded cursor-pointer
//               transition-all duration-200
//               ${selectedCategory === cat.key 
//                 ? (darkMode ? 'bg-gray-800' : 'bg-gray-100') 
//                 : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
//               }
//             `}
//             onClick={() => setSelectedCategory(
//               selectedCategory === cat.key ? null : cat.key
//             )}
//           >
//             <div className="text-[8px] sm:text-[10px] truncate" style={{ color: cat.color }}>
//               {cat.name}
//             </div>
//             <div className="flex items-center justify-center gap-0.5">
//               <span className={`text-[10px] sm:text-xs font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                 {cat.value}
//               </span>
//               <span className={`text-[6px] sm:text-[8px] ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
//                 ({cat.percentage}%)
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* CSS for hiding scrollbar */}
//       <style>{`
//         .hide-scrollbar {
//           -ms-overflow-style: none;
//           scrollbar-width: none;
//         }
//         .hide-scrollbar::-webkit-scrollbar {
//           display: none;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default TrendComposedChart;


import React, { useState, useEffect, useRef } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Sector } from 'recharts';

const TrendComposedChart = ({ data, darkMode = false }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [chartDimensions, setChartDimensions] = useState({ width: 0, height: 0 });
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const chartContainerRef = useRef(null);

  // Sample data if no data provided
  const sampleData = [
    { month: 'Jan', attendance: 92, overtime: 45, late: 12, trend: 88 },
    { month: 'Feb', attendance: 88, overtime: 52, late: 18, trend: 85 },
    { month: 'Mar', attendance: 95, overtime: 38, late: 8, trend: 92 },
    { month: 'Apr', attendance: 86, overtime: 58, late: 22, trend: 82 },
    { month: 'May', attendance: 90, overtime: 42, late: 14, trend: 87 },
    { month: 'Jun', attendance: 93, overtime: 48, late: 10, trend: 90 },
    { month: 'Jul', attendance: 89, overtime: 55, late: 16, trend: 86 }
  ];

  const chartData = data || sampleData;

  // Expanded color palette for months
  const monthColors = {
    Jan: { light: '#60A5FA', main: '#3B82F6', dark: '#2563EB' },      // Blue
    Feb: { light: '#F87171', main: '#EF4444', dark: '#DC2626' },      // Red
    Mar: { light: '#FBBF24', main: '#F59E0B', dark: '#D97706' },      // Amber
    Apr: { light: '#34D399', main: '#10B981', dark: '#059669' },      // Emerald
    May: { light: '#A78BFA', main: '#8B5CF6', dark: '#7C3AED' },      // Purple
    Jun: { light: '#F472B6', main: '#EC4899', dark: '#DB2777' },      // Pink
    Jul: { light: '#6EE7B7', main: '#34D399', dark: '#10B981' },      // Teal
    Aug: { light: '#FCD34D', main: '#FBBF24', dark: '#F59E0B' },      // Yellow
    Sep: { light: '#93C5FD', main: '#60A5FA', dark: '#3B82F6' },      // Light Blue
    Oct: { light: '#FDBA74', main: '#FB923C', dark: '#F97316' },      // Orange
    Nov: { light: '#C4B5FD', main: '#A78BFA', dark: '#8B5CF6' },      // Lavender
    Dec: { light: '#F9A8D4', main: '#F472B6', dark: '#EC4899' }       // Rose
  };

  // Responsive chart sizing based on container dimensions
  useEffect(() => {
    const updateDimensions = () => {
      if (chartContainerRef.current) {
        const { width, height } = chartContainerRef.current.getBoundingClientRect();
        setChartDimensions({ width, height });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    
    const observer = new ResizeObserver(updateDimensions);
    if (chartContainerRef.current) {
      observer.observe(chartContainerRef.current);
    }

    return () => {
      window.removeEventListener('resize', updateDimensions);
      observer.disconnect();
    };
  }, []);

  // Calculate dynamic radii based on container size
  const getRadii = () => {
    const minDimension = Math.min(chartDimensions.width, chartDimensions.height - 80);
    
    if (minDimension < 300) {
      return {
        outer: minDimension * 0.38,
        inner: minDimension * 0.24,
        center: minDimension * 0.18
      };
    } else if (minDimension < 400) {
      return {
        outer: minDimension * 0.36,
        inner: minDimension * 0.23,
        center: minDimension * 0.17
      };
    } else {
      return {
        outer: minDimension * 0.34,
        inner: minDimension * 0.21,
        center: minDimension * 0.15
      };
    }
  };

  const radii = getRadii();

  // Modern color palette for categories
  const colors = {
    attendance: {
      main: '#6366F1',
      light: '#8183F4',
      lighter: '#A5B4FC',
      gradient: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)'
    },
    overtime: {
      main: '#F59E0B',
      light: '#F7B23B',
      lighter: '#FCD34D',
      gradient: 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)'
    },
    late: {
      main: '#EF4444',
      light: '#F26868',
      lighter: '#FCA5A5',
      gradient: 'linear-gradient(135deg, #EF4444 0%, #EC4899 100%)'
    },
    text: darkMode ? '#F9FAFB' : '#111827',
    textSecondary: darkMode ? '#9CA3AF' : '#6B7280',
    textMuted: darkMode ? '#6B7280' : '#9CA3AF',
    bg: darkMode ? '#111827' : '#FFFFFF',
    cardBg: darkMode ? '#1F2937' : '#F9FAFB',
    border: darkMode ? '#374151' : '#E5E7EB'
  };

  // Prepare enhanced data structure with better percentages
  const prepareEnhancedData = () => {
    const categories = ['attendance', 'overtime', 'late'];
    
    // Calculate totals and percentages
    const totals = categories.reduce((acc, category) => ({
      ...acc,
      [category]: chartData.reduce((sum, item) => sum + item[category], 0)
    }), {});

    const grandTotal = Object.values(totals).reduce((a, b) => a + b, 0);

    // Create hierarchical data with metadata
    const categoryData = categories.map(category => ({
      name: category.charAt(0).toUpperCase() + category.slice(1),
      key: category,
      value: totals[category],
      percentage: ((totals[category] / grandTotal) * 100).toFixed(1),
      color: colors[category].main,
      lightColor: colors[category].light,
      gradient: colors[category].gradient,
      children: chartData.map(item => ({
        name: item.month,
        fullName: `${item.month} ${category}`,
        value: item[category],
        percentage: ((item[category] / totals[category]) * 100).toFixed(1),
        totalPercentage: ((item[category] / grandTotal) * 100).toFixed(1),
        category: category,
        month: item.month,
        monthColor: monthColors[item.month]?.main || colors[category].light,
        color: colors[category].light,
        trend: item.trend
      }))
    }));

    // Calculate month-wise totals for additional insights
    const monthTotals = chartData.map(item => ({
      month: item.month,
      total: item.attendance + item.overtime + item.late,
      attendance: item.attendance,
      overtime: item.overtime,
      late: item.late,
      trend: item.trend,
      color: monthColors[item.month]?.main || '#6B7280',
      lightColor: monthColors[item.month]?.light || '#9CA3AF'
    }));

    return { categoryData, grandTotal, monthTotals };
  };

  const { categoryData, grandTotal, monthTotals } = prepareEnhancedData();

  // Flatten data for visualization
  const getVisualizationData = () => {
    // Inner ring - categories
    const innerRing = categoryData.map(cat => ({
      ...cat,
      id: `cat-${cat.key}`,
      isCategory: true
    }));

    // Outer ring - monthly breakdown with month-specific colors
    const outerRing = categoryData.flatMap(cat =>
      cat.children.map(child => ({
        ...child,
        id: `month-${cat.key}-${child.month}`,
        parentCategory: cat.key,
        parentValue: cat.value,
        categoryColor: cat.color,
        displayName: `${child.month}`,
        fill: monthColors[child.month]?.main || child.color
      }))
    );

    return { innerRing, outerRing };
  };

  const { innerRing, outerRing } = getVisualizationData();

  // Enhanced active shape with better positioning
  const renderActiveShape = (props) => {
    const RADIAN = Math.PI / 180;
    const { 
      cx, cy, midAngle, innerRadius, outerRadius, 
      startAngle, endAngle, fill, payload, percent, value 
    } = props;
    
    const sin = Math.sin(-RADIAN * midAngle);
    const cos = Math.cos(-RADIAN * midAngle);
    
    // Responsive offsets
    const isSmallScreen = chartDimensions.width < 400;
    const offset1 = isSmallScreen ? 5 : 10;
    const offset2 = isSmallScreen ? 15 : 25;
    
    const sx = cx + (outerRadius + offset1) * cos;
    const sy = cy + (outerRadius + offset1) * sin;
    const ex = sx + (cos >= 0 ? 1 : -1) * offset2;
    const ey = sy;

    // Only show detailed label on larger screens
    const showLabel = chartDimensions.width > 350;

    return (
      <g>
        {/* Glow effect */}
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius - 1}
          outerRadius={outerRadius + 3}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
          opacity={0.3}
        />
        
        {/* Main sector */}
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
          stroke={darkMode ? '#374151' : '#FFFFFF'}
          strokeWidth={2}
        />
        
        {/* Highlight border */}
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={outerRadius}
          outerRadius={outerRadius + 2}
          startAngle={startAngle}
          endAngle={endAngle}
          fill="none"
          stroke={fill}
          strokeWidth={1.5}
          strokeOpacity={0.8}
        />

        {showLabel && (
          <>
            {/* Connection line */}
            <path 
              d={`M${sx},${sy}L${ex},${ey}`} 
              stroke={fill} 
              fill="none" 
              strokeWidth={1.5}
              strokeDasharray="4,3"
            />
            
            {/* Value indicator */}
            <circle 
              cx={ex} 
              cy={ey} 
              r={4} 
              fill={fill} 
              stroke={darkMode ? '#1F2937' : '#FFFFFF'} 
              strokeWidth={2}
            />
            
            {/* Mini label */}
            <text
              x={ex + (cos >= 0 ? 8 : -8)}
              y={ey - 8}
              textAnchor={cos >= 0 ? 'start' : 'end'}
              fill={colors.text}
              fontSize={10}
              fontWeight="600"
            >
              {payload.name}
            </text>
            <text
              x={ex + (cos >= 0 ? 8 : -8)}
              y={ey + 8}
              textAnchor={cos >= 0 ? 'start' : 'end'}
              fill={colors.textSecondary}
              fontSize={9}
            >
              {value} ({(percent * 100).toFixed(1)}%)
            </text>
          </>
        )}
      </g>
    );
  };

 // Modern tooltip with smart positioning - FIXED VERSION
const CustomTooltip = ({ active, payload, coordinate }) => {
  const tooltipRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPositioned, setIsPositioned] = useState(false);

  // Calculate position once when tooltip becomes active
  useEffect(() => {
    if (active && payload && payload.length && tooltipRef.current && chartContainerRef.current) {
      const tooltipRect = tooltipRef.current.getBoundingClientRect();
      const containerRect = chartContainerRef.current.getBoundingClientRect();
      const centerX = containerRect.left + containerRect.width / 2;
      const centerY = containerRect.top + containerRect.height / 2;
      
      // Calculate initial position based on cursor
      let newX = coordinate?.x || 0;
      let newY = (coordinate?.y || 0) - 40;
      
      // Get tooltip dimensions for overlap check
      const tooltipWidth = tooltipRect.width;
      const tooltipHeight = tooltipRect.height;
      
      // Check if tooltip would cover center area
      const tooltipLeft = newX - tooltipWidth / 2;
      const tooltipRight = newX + tooltipWidth / 2;
      const tooltipTop = newY - tooltipHeight;
      const tooltipBottom = newY;
      
      const centerLeft = centerX - 60;
      const centerRight = centerX + 60;
      const centerTop = centerY - 60;
      const centerBottom = centerY + 60;
      
      // If overlap, reposition to side
      if (!(tooltipRight < centerLeft || 
            tooltipLeft > centerRight || 
            tooltipBottom < centerTop || 
            tooltipTop > centerBottom)) {
        // Reposition to the side based on cursor angle
        const dx = (coordinate?.x || 0) - centerX;
        const dy = (coordinate?.y || 0) - centerY;
        
        if (Math.abs(dx) > Math.abs(dy)) {
          // Position horizontally
          newX = centerX + (dx > 0 ? 120 : -120);
          newY = centerY - 20;
        } else {
          // Position vertically
          newX = centerX;
          newY = centerY + (dy > 0 ? 80 : -80);
        }
      }
      
      setPosition({ x: newX, y: newY });
      setIsPositioned(true);
    } else {
      setIsPositioned(false);
    }
  }, [active]); // Only depend on active state

  if (!active || !payload || !payload.length || !isPositioned) {
    return null;
  }

  const data = payload[0].payload;
  
  return (
    <div
      ref={tooltipRef}
      style={{
        position: 'fixed',
        left: position.x,
        top: position.y,
        transform: 'translate(-50%, -100%)',
        zIndex: 1000,
        pointerEvents: 'none'
      }}
    >
      <div className={`
        p-3 rounded-xl shadow-2xl
        ${darkMode ? 'bg-gray-800' : 'bg-white'}
        border-2 ${darkMode ? 'border-gray-700' : 'border-gray-200'}
        min-w-[200px] max-w-[250px]
        animate-in fade-in zoom-in duration-200
      `}>
        {/* Rest of your tooltip content remains the same */}
        <div className="flex items-center gap-2 mb-2 pb-2 border-b dark:border-gray-700">
          <div 
            className="w-6 h-6 rounded-full shadow-lg" 
            style={{ 
              backgroundColor: data.monthColor || data.color,
              boxShadow: `0 0 10px ${data.monthColor || data.color}80`
            }}
          />
          <div>
            <span className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {data.month || data.name}
            </span>
            {data.category && (
              <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full`}
                style={{
                  backgroundColor: colors[data.category]?.main + '20',
                  color: colors[data.category]?.main
                }}
              >
                {data.category}
              </span>
            )}
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Value
            </span>
            <span className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {data.value}
            </span>
          </div>
          
          {data.percentage && (
            <div className="flex justify-between items-center">
              <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Category Share
              </span>
              <span className="text-sm font-bold text-green-500">
                {data.percentage}%
              </span>
            </div>
          )}
          
          {data.totalPercentage && (
            <div className="flex justify-between items-center">
              <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Total Share
              </span>
              <span className="text-sm font-bold text-blue-500">
                {data.totalPercentage}%
              </span>
            </div>
          )}
          
          {data.trend && (
            <div className="flex justify-between items-center mt-2 pt-2 border-t dark:border-gray-700">
              <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Trend
              </span>
              <span className="text-sm font-bold text-purple-500">
                {data.trend}% ↑
              </span>
            </div>
          )}
        </div>

        <div className="mt-2 h-1 w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-300"
            style={{ 
              width: `${data.percentage || 0}%`,
              backgroundColor: data.monthColor || data.color
            }}
          />
        </div>
      </div>
    </div>
  );
};

  // Filter data based on selected category
  const filteredOuterRing = selectedCategory
    ? outerRing.filter(item => item.parentCategory === selectedCategory)
    : outerRing;

  return (
    <div ref={chartContainerRef} className="relative w-full h-full flex flex-col overflow-hidden">
      {/* Month summary cards with unique colors */}
      <div className="flex-shrink-0 overflow-x-auto pb-2 px-2 hide-scrollbar">
        <div className="flex gap-2 min-w-min">
          {monthTotals.map((month) => (
            <div
              key={month.month}
              className={`
                flex-shrink-0 px-3 py-1.5 rounded-lg text-sm
                transition-all duration-300 hover:scale-105 cursor-default
                ${darkMode ? 'bg-gray-800/80' : 'bg-white'}
                border-2 shadow-md
              `}
              style={{
                borderColor: month.color + '40',
                backgroundColor: darkMode ? '#1F2937' : 'white',
                boxShadow: `0 4px 12px ${month.color}20`
              }}
            >
              <div className="flex items-center gap-2">
                <div 
                  className="w-2.5 h-2.5 rounded-full" 
                  style={{ 
                    backgroundColor: month.color,
                    boxShadow: `0 0 8px ${month.color}`
                  }}
                />
                <span className={`font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  {month.month}
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1 gap-3">
                <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                  Total
                </span>
                <span className="font-bold text-base" style={{ color: month.color }}>
                  {month.total}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chart container */}
      <div className="flex-1 relative min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            {/* Outer Ring - Monthly breakdown with month colors */}
            <Pie
              activeIndex={activeIndex}
              activeShape={renderActiveShape}
              data={filteredOuterRing}
              cx="50%"
              cy="50%"
              innerRadius={radii.inner}
              outerRadius={radii.outer}
              dataKey="value"
              onMouseEnter={(_, index) => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              animationBegin={0}
              animationDuration={800}
            >
              {filteredOuterRing.map((entry, index) => (
                <Cell
                  key={`outer-${index}`}
                  fill={entry.monthColor || entry.color}
                  stroke={darkMode ? '#374151' : '#FFFFFF'}
                  strokeWidth={2}
                  style={{
                    filter: `drop-shadow(0 4px 8px ${entry.monthColor || entry.color}60)`,
                    opacity: selectedCategory && entry.parentCategory !== selectedCategory ? 0.3 : 1,
                    transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </Pie>

            {/* Inner Ring - Categories */}
            <Pie
              data={innerRing}
              cx="50%"
              cy="50%"
              innerRadius={radii.center}
              outerRadius={radii.inner - 8}
              dataKey="value"
              animationBegin={200}
              animationDuration={800}
            >
              {innerRing.map((entry, index) => (
                <Cell
                  key={`inner-${index}`}
                  fill={entry.color}
                  stroke={darkMode ? '#374151' : '#FFFFFF'}
                  strokeWidth={3}
                  style={{
                    filter: `drop-shadow(0 4px 8px ${entry.color}60)`,
                    opacity: selectedCategory && entry.key !== selectedCategory ? 0.4 : 1,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onClick={() => setSelectedCategory(
                    selectedCategory === entry.key ? null : entry.key
                  )}
                />
              ))}
            </Pie>

            <Tooltip 
              content={<CustomTooltip />}
              cursor={{ fill: 'transparent' }}
              position={{ x: 0, y: 0 }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center decoration with glow effect */}
        <div className={`
          absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
          w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24
          rounded-full flex flex-col items-center justify-center
          backdrop-blur-md z-10 pointer-events-none
          ${darkMode ? 'bg-gray-800/90' : 'bg-white/90'}
          shadow-2xl border-2 ${darkMode ? 'border-gray-700' : 'border-gray-200'}
        `}
        style={{
          boxShadow: darkMode 
            ? '0 10px 30px -5px rgba(0,0,0,0.5), 0 0 0 2px rgba(255,255,255,0.05)'
            : '0 10px 30px -5px rgba(0,0,0,0.2), 0 0 0 2px rgba(255,255,255,0.5)'
        }}>
          <span className={`text-[10px] sm:text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Total
          </span>
          <span className={`text-sm sm:text-base md:text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {grandTotal}
          </span>
          <span className={`text-[8px] sm:text-[10px] ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            hours
          </span>
        </div>

        {/* Category indicators with hover effects */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-4 z-10">
          {innerRing.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(
                selectedCategory === cat.key ? null : cat.key
              )}
              className="group flex items-center gap-1.5 px-2 py-1 rounded-full transition-all duration-300 hover:scale-110"
              style={{
                backgroundColor: selectedCategory === cat.key ? cat.color + '20' : 'transparent'
              }}
            >
              <div 
                className={`
                  w-2.5 h-2.5 rounded-full transition-all duration-300
                  ${selectedCategory === cat.key ? 'ring-2 ring-offset-1 dark:ring-offset-gray-900' : ''}
                `}
                style={{ 
                  backgroundColor: cat.color,
                  ringColor: cat.color,
                  boxShadow: selectedCategory === cat.key ? `0 0 12px ${cat.color}` : 'none'
                }}
              />
              <span className={`
                text-[10px] sm:text-xs font-medium transition-all duration-300
                ${darkMode ? 'text-gray-400' : 'text-gray-600'}
                ${selectedCategory === cat.key ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}
              `}>
                {cat.name} ({cat.percentage}%)
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Legend with category totals and hover effects */}
      <div className="flex-shrink-0 grid grid-cols-3 gap-2 px-3 py-2 border-t dark:border-gray-800">
        {innerRing.map((cat) => (
          <div
            key={cat.key}
            className={`
              text-center px-2 py-1.5 rounded-lg cursor-pointer
              transition-all duration-300 hover:scale-105
              ${selectedCategory === cat.key 
                ? (darkMode ? 'bg-gray-800 shadow-lg' : 'bg-gray-100 shadow-md') 
                : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
              }
            `}
            onClick={() => setSelectedCategory(
              selectedCategory === cat.key ? null : cat.key
            )}
            style={{
              borderLeft: `3px solid ${cat.color}`
            }}
          >
            <div className="text-xs font-medium truncate" style={{ color: cat.color }}>
              {cat.name}
            </div>
            <div className="flex items-center justify-center gap-1 mt-0.5">
              <span className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {cat.value}
              </span>
              <span className={`text-[10px] ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                ({cat.percentage}%)
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* CSS for animations and scrollbar */}
      <style>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        
        .animate-in {
          animation: fade-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
};

export default TrendComposedChart;

// import React, { useState, useEffect } from 'react';
// import {
//   AreaChart,
//   Area,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer
// } from 'recharts';

// const sampleData = [
//   { date: '15 Jan', value: 32.5 },
//   { date: '20 Jan', value: 31.8 },
//   { date: '25 Jan', value: 32.2 },
//   { date: 'Feb \'26', value: 33.5 },
//   { date: '05 Feb', value: 34.0 },
//   { date: '10 Feb', value: 34.2 },
//   { date: '20 Feb', value: 32.8 },
//   { date: 'Mar \'26', value: 33.4 },
//   { date: '10 Mar', value: 34.8 },
//   { date: '20 Mar', value: 35.8 },
//   { date: '25 Mar', value: 38.0 },
//   { date: '30 Mar', value: 37.8 },
// ];

// const TrendComposedChart = ({ data, darkMode = false }) => {
//   const [isMounted, setIsMounted] = useState(false);
  
//   useEffect(() => {
//     // Small delay to ensure DOM is fully ready
//     const timer = setTimeout(() => {
//       setIsMounted(true);
//     }, 100);
    
//     return () => clearTimeout(timer);
//   }, []);

//   const chartData = data || sampleData;

//   const colors = {
//     line: '#4F46E5',
//     grid: darkMode ? '#374151' : '#F3F4F6',
//     text: darkMode ? '#9CA3AF' : '#6B7280',
//     card: darkMode ? '#1F2937' : '#FFFFFF',
//     buttonBg: darkMode ? '#374151' : '#F3F4F6',
//     buttonHover: darkMode ? '#4B5563' : '#E5E7EB'
//   };

//   // Show loading placeholder until mounted
//   if (!isMounted) {
//     return (
//       <div className={`w-full h-[500px] rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
//         <div className="p-6">
//           <div className="animate-pulse">
//             <div className="h-6 bg-gray-300 rounded w-48 mb-2"></div>
//             <div className="h-4 bg-gray-300 rounded w-64 mb-8"></div>
//             <div className="flex gap-2 mb-8">
//               <div className="h-8 bg-gray-300 rounded w-20"></div>
//               <div className="h-8 bg-gray-300 rounded w-20"></div>
//               <div className="h-8 bg-gray-300 rounded w-20"></div>
//             </div>
//             <div className="h-64 bg-gray-300 rounded"></div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={`w-full h-[500px] rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} p-6`}>
//       {/* Header Section */}
//       <div className="flex justify-between items-start mb-8">
//         <div>
//           <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//             Portfolio Performance
//           </h2>
//           <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
//             Here is your performance stats of each month
//           </p>
//         </div>
        
//         <div className={`flex p-1 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
//           <button className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
//             darkMode 
//               ? 'bg-gray-800 text-white shadow-sm' 
//               : 'bg-white text-gray-900 shadow-sm'
//           }`}>
//             Monthly
//           </button>
//           <button className={`px-4 py-2 rounded-md text-sm font-medium ${
//             darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
//           }`}>
//             Quarterly
//           </button>
//           <button className={`px-4 py-2 rounded-md text-sm font-medium ${
//             darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
//           }`}>
//             Annually
//           </button>
//         </div>
//       </div>

//       {/* Chart Section - Using fixed dimensions */}
//       <div style={{ width: '100%', height: '320px', position: 'relative' }}>
//   {isMounted && (
//     <ResponsiveContainer width="100%" height="100%" minWidth={300} minHeight={300} aspect={200}>
//       <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
//         <defs>
//           <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
//             <stop offset="5%" stopColor={colors.line} stopOpacity={0.3} />
//             <stop offset="95%" stopColor={colors.line} stopOpacity={0} />
//           </linearGradient>
//         </defs>
        
//         <CartesianGrid vertical={false} stroke={colors.grid} />
        
//         <XAxis 
//           dataKey="date" 
//           axisLine={false} 
//           tickLine={false} 
//           tick={{ fill: colors.text, fontSize: 12 }}
//           dy={10}
//         />
        
//         <YAxis 
//           domain={[28, 40]} 
//           axisLine={false} 
//           tickLine={false} 
//           tick={{ fill: colors.text, fontSize: 12 }}
//           ticks={[28, 30, 32, 34, 36, 38, 40]}
//           width={35}
//         />
        
//         <Tooltip 
//           contentStyle={{ 
//             borderRadius: '12px', 
//             border: 'none', 
//             boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
//             backgroundColor: colors.card, 
//             color: darkMode ? '#FFF' : '#000'
//           }} 
//         />

//         <Area
//           type="monotone"
//           dataKey="value"
//           stroke={colors.line}
//           strokeWidth={3}
//           fillOpacity={1}
//           fill="url(#chartGradient)"
//           activeDot={{ r: 6, strokeWidth: 0, fill: colors.line }}
//         />
//       </AreaChart>
//     </ResponsiveContainer>
//   )}
//   {!isMounted && (
//     <div style={{ 
//       width: '100%', 
//       height: '100%', 
//       display: 'flex', 
//       alignItems: 'center', 
//       justifyContent: 'center',
//       color: colors.text 
//     }}>
//       Loading chart...
//     </div>
//   )}
// </div>
//     </div>
//   );
// };

// export default TrendComposedChart;