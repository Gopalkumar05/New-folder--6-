// // components/StatCard.jsx
// import React from 'react';

// const StatCard = ({ stat, activeUsers }) => {
//   const Icon = stat.icon;
//   const percentage = (stat.value / activeUsers) * 100;

//   return (
//     <div className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all group">
//       <div className="flex items-center justify-between">
//         <div className="min-w-0 flex-1">
//           <p className="text-[10px] sm:text-xs text-gray-500 truncate">{stat.name}</p>
//           <p className="text-lg sm:text-2xl font-bold mt-1 truncate" style={{ color: stat.color }}>
//             {stat.value}
//           </p>
//         </div>
//         <div 
//           className="p-2 sm:p-3 rounded-lg group-hover:scale-110 transition-transform flex-shrink-0 ml-2"
//           style={{ backgroundColor: `${stat.color}15` }}
//         >
//           <Icon className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: stat.color }} />
//         </div>
//       </div>
//       <div className="mt-2 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
//         <div 
//           className="h-full rounded-full transition-all duration-500"
//           style={{ width: `${percentage}%`, backgroundColor: stat.color }}
//         />
//       </div>
//     </div>
//   );
// };

// export default StatCard;

// components/StatCard.jsx
import React from 'react';

const StatCard = ({ stat, activeUsers, darkMode }) => {
  const Icon = stat.icon;
  const percentage = (stat.value / activeUsers) * 100;

  return (
    <div className={`
      rounded-xl p-3 sm:p-4 shadow-sm border transition-all group
      ${darkMode 
        ? 'bg-gray-800 border-gray-700 hover:shadow-gray-900/30' 
        : 'bg-white border-gray-100 hover:shadow-md'
      }
    `}>
      <div className="flex items-center justify-between">
        <div className="min-w-0 flex-1">
          <p className={`
            text-[10px] sm:text-xs truncate
            ${darkMode ? 'text-gray-400' : 'text-gray-500'}
          `}>
            {stat.name}
          </p>
          <p 
            className="text-lg sm:text-2xl font-bold mt-1 truncate" 
            style={{ color: stat.color }}
          >
            {stat.value}
          </p>
        </div>
        <div 
          className="p-2 sm:p-3 rounded-lg group-hover:scale-110 transition-transform flex-shrink-0 ml-2"
          style={{ backgroundColor: `${stat.color}${darkMode ? '20' : '15'}` }}
        >
          <Icon className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: stat.color }} />
        </div>
      </div>
      <div className="mt-2 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${percentage}%`, backgroundColor: stat.color }}
        />
      </div>
    </div>
  );
};

export default StatCard;