

// import React from 'react';
// import { Clock, MoreVertical, Fingerprint, Smartphone, UserCheck } from 'lucide-react';
// import { ATTENDANCE_TYPES } from '../../constants/index';

// const RecentPunchesCard = ({ punches, darkMode = false }) => {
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

//   return (
//     <div className={`p-4 sm:p-6 rounded-xl shadow-sm border ${
//       darkMode 
//         ? 'bg-gray-800 border-gray-700' 
//         : 'bg-white border-gray-100'
//     }`}>
//       <div className="flex justify-between items-center mb-4">
//         <h2 className={`text-base sm:text-lg font-semibold ${
//           darkMode ? 'text-white' : 'text-gray-900'
//         }`}>
//           Recent Punches
//         </h2>
//         <span className={`text-xs px-2 py-1 rounded ${
//           darkMode 
//             ? 'text-gray-300 bg-gray-700' 
//             : 'text-gray-500 bg-gray-100'
//         }`}>
//           Live Updates
//         </span>
//       </div>
      
//       <div className="space-y-3 max-h-[600px] overflow-y-auto custom-scrollbar">
//         {punches.map((punch, index) => (
//           <div 
//             key={index} 
//             className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
//               darkMode 
//                 ? 'bg-gray-700/50 hover:bg-gray-700' 
//                 : 'bg-gray-50 hover:bg-gray-100'
//             }`}
//           >
//             <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
//               <div className={`w-2 h-2 rounded-full flex-shrink-0 ${getPunchTypeColor(punch.type)}`} />
              
//               <div className={`p-1 rounded-full flex-shrink-0 ${
//                 darkMode ? 'bg-gray-600' : 'bg-white'
//               }`}>
//                 <Clock className={`w-4 h-4 ${
//                   darkMode ? 'text-gray-300' : 'text-gray-500'
//                 }`} />
//               </div>
              
//               <span className={`text-xs sm:text-sm font-medium flex-shrink-0 ${
//                 darkMode ? 'text-gray-200' : 'text-gray-900'
//               }`}>
//                 {punch.time}
//               </span>
              
//               <div className="ml-2 min-w-0">
//                 <p className={`text-xs sm:text-sm font-medium truncate ${
//                   darkMode ? 'text-white' : 'text-gray-900'
//                 }`}>
//                   {punch.name}
//                 </p>
//                 <div className="flex items-center space-x-1 text-xs">
//                   <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
//                     {punch.empCode}
//                   </span>
//                   <span className={darkMode ? 'text-gray-500' : 'text-gray-400'}>•</span>
//                   <div className={`flex items-center space-x-1 ${
//                     darkMode ? 'text-gray-400' : 'text-gray-500'
//                   }`}>
//                     {getPunchTypeIcon(punch.type)}
//                     <span>{punch.type}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             <button className={`p-1 rounded-lg transition-colors flex-shrink-0 ml-2 ${
//               darkMode 
//                 ? 'hover:bg-gray-600 text-gray-400' 
//                 : 'hover:bg-gray-200 text-gray-400'
//             }`}>
//               <MoreVertical className="w-4 h-4" />
//             </button>
//           </div>
//         ))}
//       </div>
      
   
//     </div>
//   );
// };

// export default RecentPunchesCard;


// import React, { useState, useEffect, useRef } from 'react';
// import { 
//   Clock, MoreVertical, Fingerprint, Smartphone, UserCheck, 
//   RefreshCw, Bell, Activity, Wifi
// } from 'lucide-react';
// import { ATTENDANCE_TYPES } from '../../constants/index';

// const RecentPunchesCard = ({ 
//   punches = [], 
//   darkMode = false,
//   onViewAllClick = () => {},
//   refreshInterval = 5000,
//   maxPunches = 20
// }) => {
//   const [displayPunches, setDisplayPunches] = useState([]);
//   const [lastUpdated, setLastUpdated] = useState(new Date());
//   const [isRefreshing, setIsRefreshing] = useState(false);
//   const [liveIndicator, setLiveIndicator] = useState(true);
//   const [newPunchId, setNewPunchId] = useState(null);
  
//   const scrollRef = useRef(null);
//   const prevPunchesRef = useRef([]);

//   // Update display punches when props change
//   useEffect(() => {
//     if (punches && punches.length > 0) {
//       // Check for new punches
//       const prevIds = new Set(prevPunchesRef.current.map(p => p.id || p.time + p.empCode));
//       const newPunches = punches.filter(p => !prevIds.has(p.id || p.time + p.empCode));
      
//       if (newPunches.length > 0) {
//         // Highlight the newest punch
//         setNewPunchId(newPunches[0].id || newPunches[0].time + newPunches[0].empCode);
        
//         // Auto-scroll to top to show new punch
//         if (scrollRef.current) {
//           scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
//         }
        
//         // Remove highlight after 3 seconds
//         setTimeout(() => setNewPunchId(null), 3000);
//       }
      
//       setDisplayPunches(punches.slice(0, maxPunches));
//       setLastUpdated(new Date());
//       prevPunchesRef.current = punches;
//     }
//   }, [punches, maxPunches]);

//   // Auto-refresh functionality
//   useEffect(() => {
//     const interval = setInterval(() => {
//       refreshPunches();
//     }, refreshInterval);

//     return () => clearInterval(interval);
//   }, [refreshInterval]);

//   // Simulate live indicator pulse
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setLiveIndicator(prev => !prev);
//     }, 1000);
    
//     return () => clearInterval(interval);
//   }, []);

//   const refreshPunches = () => {
//     setIsRefreshing(true);
//     setLastUpdated(new Date());
//     setTimeout(() => setIsRefreshing(false), 500);
//   };

//   const getPunchTypeColor = (type) => {
//     switch(type) {
//       case ATTENDANCE_TYPES.BIOMETRIC:
//         return darkMode ? '#60A5FA' : '#3B82F6'; // blue
//       case ATTENDANCE_TYPES.MOBILE:
//         return darkMode ? '#4ADE80' : '#22C55E'; // green
//       case ATTENDANCE_TYPES.MANUAL:
//         return darkMode ? '#FBBF24' : '#EAB308'; // yellow
//       default:
//         return darkMode ? '#9CA3AF' : '#6B7280'; // gray
//     }
//   };

//   const getPunchTypeBgColor = (type) => {
//     switch(type) {
//       case ATTENDANCE_TYPES.BIOMETRIC:
//         return darkMode ? 'bg-blue-500/20' : 'bg-blue-100';
//       case ATTENDANCE_TYPES.MOBILE:
//         return darkMode ? 'bg-green-500/20' : 'bg-green-100';
//       case ATTENDANCE_TYPES.MANUAL:
//         return darkMode ? 'bg-yellow-500/20' : 'bg-yellow-100';
//       default:
//         return darkMode ? 'bg-gray-500/20' : 'bg-gray-100';
//     }
//   };

//   const getPunchTypeIcon = (type) => {
//     const iconColor = darkMode ? 'text-gray-300' : 'text-gray-600';
    
//     switch(type) {
//       case ATTENDANCE_TYPES.BIOMETRIC:
//         return <Fingerprint className={`w-3 h-3 ${iconColor}`} />;
//       case ATTENDANCE_TYPES.MOBILE:
//         return <Smartphone className={`w-3 h-3 ${iconColor}`} />;
//       case ATTENDANCE_TYPES.MANUAL:
//         return <UserCheck className={`w-3 h-3 ${iconColor}`} />;
//       default:
//         return <Clock className={`w-3 h-3 ${iconColor}`} />;
//     }
//   };

//   const getTimeAgo = (timestamp) => {
//     if (!timestamp) return '';
    
//     const now = new Date();
//     const punchTime = new Date(timestamp);
//     const diffSeconds = Math.floor((now - punchTime) / 1000);
    
//     if (diffSeconds < 10) return 'Just now';
//     if (diffSeconds < 60) return `${diffSeconds}s ago`;
    
//     const diffMinutes = Math.floor(diffSeconds / 60);
//     if (diffMinutes === 1) return '1m ago';
//     if (diffMinutes < 60) return `${diffMinutes}m ago`;
    
//     const diffHours = Math.floor(diffMinutes / 60);
//     if (diffHours === 1) return '1h ago';
//     if (diffHours < 24) return `${diffHours}h ago`;
    
//     return punchTime.toLocaleDateString();
//   };

//   const isNewPunch = (punch) => {
//     const punchId = punch.id || punch.time + punch.empCode;
//     return punchId === newPunchId;
//   };

//   // If no punches, show empty state
//   if (!displayPunches || displayPunches.length === 0) {
//     return (
//       <div className={`p-4 sm:p-6 rounded-xl shadow-sm border ${
//         darkMode 
//           ? 'bg-gray-800 border-gray-700' 
//           : 'bg-white border-gray-100'
//       }`}>
//         <div className="flex justify-between items-center mb-4">
//           <h2 className={`text-base sm:text-lg font-semibold ${
//             darkMode ? 'text-white' : 'text-gray-900'
//           }`}>
//             Recent Punches
//           </h2>
//           <button
//             onClick={refreshPunches}
//             disabled={isRefreshing}
//             className={`text-xs px-2 py-1 rounded transition-colors flex items-center space-x-1 ${
//               darkMode 
//                 ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
//                 : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//             } ${isRefreshing ? 'opacity-50 cursor-not-allowed' : ''}`}
//           >
//             <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
//             <span className="hidden xs:inline">Refresh</span>
//           </button>
//         </div>
        
//         <div className={`text-center py-12 ${
//           darkMode ? 'text-gray-400' : 'text-gray-500'
//         }`}>
//           <Activity className="w-12 h-12 mx-auto mb-3 opacity-50" />
//           <p>No recent punches available</p>
//           <p className="text-xs mt-2">Waiting for live data...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={`p-4 sm:p-6 rounded-xl shadow-sm border ${
//       darkMode 
//         ? 'bg-gray-800 border-gray-700' 
//         : 'bg-white border-gray-100'
//     }`}>
//       {/* Header with Live Indicator and Refresh */}
//       <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-4">
//         <div className="flex items-center space-x-2">
//           <h2 className={`text-base sm:text-lg font-semibold ${
//             darkMode ? 'text-white' : 'text-gray-900'
//           }`}>
//             Recent Punches
//           </h2>
//           <div className="flex items-center space-x-1">
//             <div className={`w-2 h-2 rounded-full ${liveIndicator ? 'bg-green-500' : 'bg-green-300'} transition-colors duration-300`} />
//             <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
//               LIVE
//             </span>
//           </div>
//         </div>
        
//         <div className="flex items-center space-x-2">
//           <div className={`flex items-center space-x-1 text-xs px-2 py-1 rounded ${
//             darkMode 
//               ? 'bg-gray-700 text-gray-300' 
//               : 'bg-gray-100 text-gray-600'
//           }`}>
//             <Wifi className="w-3 h-3" />
//             <span>Connected</span>
//           </div>
          
//           <button
//             onClick={refreshPunches}
//             disabled={isRefreshing}
//             className={`text-xs px-2 py-1 rounded transition-colors flex items-center space-x-1 ${
//               darkMode 
//                 ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
//                 : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//             } ${isRefreshing ? 'opacity-50 cursor-not-allowed' : ''}`}
//           >
//             <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
//             <span className="hidden xs:inline">Refresh</span>
//           </button>
//         </div>
//       </div>

//       {/* Last Updated and Stats */}
//       <div className={`text-xs mb-3 flex flex-wrap justify-between items-center ${
//         darkMode ? 'text-gray-400' : 'text-gray-500'
//       }`}>
//         <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
//         <span className="flex items-center space-x-1">
//           <Bell className="w-3 h-3" />
//           <span>{displayPunches.length} today</span>
//         </span>
//       </div>
      
//       {/* Punches List with Smooth Scroll */}
//       <div 
//         ref={scrollRef}
//         className="space-y-2 max-h-[500px] overflow-y-auto custom-scrollbar pr-1 scroll-smooth"
//       >
//         {displayPunches.map((punch, index) => {
//           const isLatest = index === 0;
//           const isNew = isNewPunch(punch);
//           const typeColor = getPunchTypeColor(punch.type);
//           const typeBgColor = getPunchTypeBgColor(punch.type);
          
//           return (
//             <div 
//               key={punch.id || index} 
//               className={`
//                 relative flex items-center justify-between p-3 rounded-lg 
//                 transition-all duration-300
//                 ${darkMode 
//                   ? 'bg-gray-700/50 hover:bg-gray-700' 
//                   : 'bg-gray-50 hover:bg-gray-100'
//                 }
//                 ${isNew ? 'shadow-lg' : ''}
//               `}
//               style={{
//                 animation: isNew ? 'pulseHighlight 2s ease-in-out' : 'none'
//               }}
//             >
//               {/* Device Color Strip */}
//               <div 
//                 className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg"
//                 style={{ 
//                   backgroundColor: typeColor,
//                   animation: 'deviceBlink 1.5s ease-in-out infinite'
//                 }}
//               />
              
//               <div className="flex items-center space-x-3 pl-4 min-w-0 flex-1">
//                 {/* Device Icon with Background */}
//                 <div className={`relative p-1.5 rounded-full ${typeBgColor}`}>
//                   {getPunchTypeIcon(punch.type)}
//                 </div>
                
//                 {/* Time */}
//                 <span className={`text-sm font-medium flex-shrink-0 ${
//                   darkMode ? 'text-gray-200' : 'text-gray-900'
//                 }`}>
//                   {punch.time}
//                 </span>
                
//                 {/* Employee Info */}
//                 <div className="min-w-0 flex-1">
//                   <div className="flex items-center gap-2">
//                     <p className={`text-sm font-medium truncate ${
//                       darkMode ? 'text-white' : 'text-gray-900'
//                     }`}>
//                       {punch.name}
//                     </p>
//                     {punch.timestamp && (
//                       <span className={`text-[10px] px-1.5 py-0.5 rounded-full whitespace-nowrap ${
//                         darkMode ? 'bg-gray-600 text-gray-300' : 'bg-gray-200 text-gray-600'
//                       }`}>
//                         {getTimeAgo(punch.timestamp)}
//                       </span>
//                     )}
//                   </div>
                  
//                   {/* Details Row */}
//                   <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mt-0.5">
//                     <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
//                       {punch.empCode}
//                     </span>
//                     <span className="text-gray-400">•</span>
//                     <span className="truncate max-w-[100px] text-gray-500">
//                       {punch.department}
//                     </span>
//                     <span className="text-gray-400">•</span>
//                     <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
//                       {punch.type}
//                     </span>
//                   </div>
//                 </div>
//               </div>
              
//               {/* Actions */}
//               <button className={`p-1.5 rounded-lg transition-colors flex-shrink-0 ml-2 ${
//                 darkMode 
//                   ? 'hover:bg-gray-600 text-gray-400' 
//                   : 'hover:bg-gray-200 text-gray-400'
//               }`}>
//                 <MoreVertical className="w-3.5 h-3.5" />
//               </button>
//             </div>
//           );
//         })}
//       </div>
      
//       {/* View All Button */}
//       {displayPunches.length > 0 && (
//         <button 
//           onClick={onViewAllClick}
//           className={`w-full mt-4 text-sm font-medium py-3 rounded-lg transition-colors ${
//             darkMode 
//               ? 'text-blue-400 hover:text-blue-300 hover:bg-gray-700' 
//               : 'text-blue-600 hover:text-blue-700 hover:bg-blue-50'
//           }`}
//         >
//           View All {displayPunches.length} Punches →
//         </button>
//       )}

//       {/* Custom Styles */}
//       <style>{`
//         @keyframes deviceBlink {
//           0%, 100% { opacity: 1; }
//           50% { opacity: 0.4; }
//         }
        
//         @keyframes pulseHighlight {
//           0% { 
//             box-shadow: 0 0 0 0 ${darkMode ? 'rgba(59, 130, 246, 0.7)' : 'rgba(59, 130, 246, 0.5)'};
//           }
//           50% { 
//             box-shadow: 0 0 0 10px rgba(59, 130, 246, 0);
//           }
//           100% { 
//             box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
//           }
//         }
        
//         .custom-scrollbar::-webkit-scrollbar {
//           width: 4px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-track {
//           background: ${darkMode ? '#374151' : '#f1f1f1'};
//           border-radius: 4px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-thumb {
//           background: ${darkMode ? '#4B5563' : '#888'};
//           border-radius: 4px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-thumb:hover {
//           background: ${darkMode ? '#6B7280' : '#555'};
//         }
//       `}</style>
//     </div>
//   );
// };

// export default RecentPunchesCard;

// import React, { useState, useEffect, useRef } from 'react';
// import { 
//   Clock, MoreVertical, Fingerprint, Smartphone, UserCheck, 
//   RefreshCw, Bell, Activity, Wifi
// } from 'lucide-react';
// import { ATTENDANCE_TYPES } from '../../constants/index';

// const RecentPunchesCard = ({ 
//   punches = [], 
//   darkMode = false,
//   onViewAllClick = () => {},
//   refreshInterval = 5000,
//   maxPunches = 20
// }) => {
//   const [displayPunches, setDisplayPunches] = useState([]);
//   const [lastUpdated, setLastUpdated] = useState(new Date());
//   const [isRefreshing, setIsRefreshing] = useState(false);
//   const [liveIndicator, setLiveIndicator] = useState(true);
//   const [newPunchId, setNewPunchId] = useState(null);
  
//   const scrollRef = useRef(null);
//   const prevPunchesRef = useRef([]);

//   // Update display punches when props change
//   useEffect(() => {
//     if (punches && punches.length > 0) {
//       // Check for new punches
//       const prevIds = new Set(prevPunchesRef.current.map(p => p.id || p.time + p.empCode));
//       const newPunches = punches.filter(p => !prevIds.has(p.id || p.time + p.empCode));
      
//       if (newPunches.length > 0) {
//         // Highlight the newest punch
//         setNewPunchId(newPunches[0].id || newPunches[0].time + newPunches[0].empCode);
        
//         // Auto-scroll to top to show new punch
//         if (scrollRef.current) {
//           scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
//         }
        
//         // Remove highlight after 3 seconds
//         setTimeout(() => setNewPunchId(null), 3000);
//       }
      
//       setDisplayPunches(punches.slice(0, maxPunches));
//       setLastUpdated(new Date());
//       prevPunchesRef.current = punches;
//     }
//   }, [punches, maxPunches]);

//   // Auto-refresh functionality
//   useEffect(() => {
//     const interval = setInterval(() => {
//       refreshPunches();
//     }, refreshInterval);

//     return () => clearInterval(interval);
//   }, [refreshInterval]);

//   // Simulate live indicator pulse
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setLiveIndicator(prev => !prev);
//     }, 1000);
    
//     return () => clearInterval(interval);
//   }, []);

//   const refreshPunches = () => {
//     setIsRefreshing(true);
//     setLastUpdated(new Date());
//     setTimeout(() => setIsRefreshing(false), 500);
//   };

//   const getPunchTypeColor = (type) => {
//     switch(type) {
//       case ATTENDANCE_TYPES.BIOMETRIC:
//         return darkMode ? '#60A5FA' : '#3B82F6'; // blue
//       case ATTENDANCE_TYPES.MOBILE:
//         return darkMode ? '#4ADE80' : '#22C55E'; // green
//       case ATTENDANCE_TYPES.MANUAL:
//         return darkMode ? '#FBBF24' : '#EAB308'; // yellow
//       default:
//         return darkMode ? '#9CA3AF' : '#6B7280'; // gray
//     }
//   };

//   const getPunchTypeBgColor = (type) => {
//     switch(type) {
//       case ATTENDANCE_TYPES.BIOMETRIC:
//         return darkMode ? 'bg-blue-500/20' : 'bg-blue-100';
//       case ATTENDANCE_TYPES.MOBILE:
//         return darkMode ? 'bg-green-500/20' : 'bg-green-100';
//       case ATTENDANCE_TYPES.MANUAL:
//         return darkMode ? 'bg-yellow-500/20' : 'bg-yellow-100';
//       default:
//         return darkMode ? 'bg-gray-500/20' : 'bg-gray-100';
//     }
//   };

//   const getPunchTypeIcon = (type) => {
//     const iconColor = darkMode ? 'text-gray-300' : 'text-gray-600';
    
//     switch(type) {
//       case ATTENDANCE_TYPES.BIOMETRIC:
//         return <Fingerprint className={`w-3 h-3 ${iconColor}`} />;
//       case ATTENDANCE_TYPES.MOBILE:
//         return <Smartphone className={`w-3 h-3 ${iconColor}`} />;
//       case ATTENDANCE_TYPES.MANUAL:
//         return <UserCheck className={`w-3 h-3 ${iconColor}`} />;
//       default:
//         return <Clock className={`w-3 h-3 ${iconColor}`} />;
//     }
//   };

//   const getTimeAgo = (timestamp) => {
//     if (!timestamp) return '';
    
//     const now = new Date();
//     const punchTime = new Date(timestamp);
//     const diffSeconds = Math.floor((now - punchTime) / 1000);
    
//     if (diffSeconds < 10) return 'Just now';
//     if (diffSeconds < 60) return `${diffSeconds}s ago`;
    
//     const diffMinutes = Math.floor(diffSeconds / 60);
//     if (diffMinutes === 1) return '1m ago';
//     if (diffMinutes < 60) return `${diffMinutes}m ago`;
    
//     const diffHours = Math.floor(diffMinutes / 60);
//     if (diffHours === 1) return '1h ago';
//     if (diffHours < 24) return `${diffHours}h ago`;
    
//     return punchTime.toLocaleDateString();
//   };

//   const isNewPunch = (punch) => {
//     const punchId = punch.id || punch.time + punch.empCode;
//     return punchId === newPunchId;
//   };

//   // If no punches, show empty state
//   if (!displayPunches || displayPunches.length === 0) {
//     return (
//       <div className={`p-4 sm:p-6 rounded-xl shadow-sm border ${
//         darkMode 
//           ? 'bg-gray-800 border-gray-700' 
//           : 'bg-white border-gray-100'
//       }`}>
//         <div className="flex justify-between items-center mb-4">
//           <h2 className={`text-base sm:text-lg font-semibold ${
//             darkMode ? 'text-white' : 'text-gray-900'
//           }`}>
//             Recent Punches
//           </h2>
//           <button
//             onClick={refreshPunches}
//             disabled={isRefreshing}
//             className={`text-xs px-2 py-1 rounded transition-colors flex items-center space-x-1 ${
//               darkMode 
//                 ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
//                 : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//             } ${isRefreshing ? 'opacity-50 cursor-not-allowed' : ''}`}
//           >
//             <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
//             <span className="hidden xs:inline">Refresh</span>
//           </button>
//         </div>
        
//         <div className={`text-center py-12 ${
//           darkMode ? 'text-gray-400' : 'text-gray-500'
//         }`}>
//           <Activity className="w-12 h-12 mx-auto mb-3 opacity-50" />
//           <p>No recent punches available</p>
//           <p className="text-xs mt-2">Waiting for live data...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={`p-4 sm:p-6 rounded-xl shadow-sm border ${
//       darkMode 
//         ? 'bg-gray-800 border-gray-700' 
//         : 'bg-white border-gray-100'
//     }`}>
//       {/* Header with Live Indicator and Refresh */}
//       <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-4">
//         <div className="flex items-center space-x-2">
//           <h2 className={`text-base sm:text-lg font-semibold ${
//             darkMode ? 'text-white' : 'text-gray-900'
//           }`}>
//             Recent Punches
//           </h2>
//           <div className="flex items-center space-x-1">
//             <div className={`w-2 h-2 rounded-full ${liveIndicator ? 'bg-green-500' : 'bg-green-300'} transition-colors duration-300`} />
//             <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
//               LIVE
//             </span>
//           </div>
//         </div>
        
//         <div className="flex items-center space-x-2">
//           <div className={`flex items-center space-x-1 text-xs px-2 py-1 rounded ${
//             darkMode 
//               ? 'bg-gray-700 text-gray-300' 
//               : 'bg-gray-100 text-gray-600'
//           }`}>
//             <Wifi className="w-3 h-3" />
//             <span>Connected</span>
//           </div>
          
//           <button
//             onClick={refreshPunches}
//             disabled={isRefreshing}
//             className={`text-xs px-2 py-1 rounded transition-colors flex items-center space-x-1 ${
//               darkMode 
//                 ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
//                 : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//             } ${isRefreshing ? 'opacity-50 cursor-not-allowed' : ''}`}
//           >
//             <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
//             <span className="hidden xs:inline">Refresh</span>
//           </button>
//         </div>
//       </div>

//       {/* Last Updated and Stats */}
//       <div className={`text-xs mb-3 flex flex-wrap justify-between items-center ${
//         darkMode ? 'text-gray-400' : 'text-gray-500'
//       }`}>
//         <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
//         <span className="flex items-center space-x-1">
//           <Bell className="w-3 h-3" />
//           <span>{displayPunches.length} today</span>
//         </span>
//       </div>
      
//       {/* Punches List with Smooth Scroll */}
//       <div 
//         ref={scrollRef}
//         className="space-y-2 max-h-[500px] overflow-y-auto custom-scrollbar pr-1 scroll-smooth"
//       >
//         {displayPunches.map((punch, index) => {
//           const isLatest = index === 0;
//           const isNew = isNewPunch(punch);
//           const typeColor = getPunchTypeColor(punch.type);
//           const typeBgColor = getPunchTypeBgColor(punch.type);
          
//           return (
//             <div 
//               key={punch.id || index} 
//               className={`
//                 relative flex items-center justify-between p-3 rounded-lg 
//                 transition-all duration-300
//                 ${darkMode 
//                   ? 'bg-gray-700/50 hover:bg-gray-700' 
//                   : 'bg-gray-50 hover:bg-gray-100'
//                 }
//                 ${isNew ? 'shadow-lg' : ''}
//               `}
//               style={{
//                 animation: isNew ? 'pulseHighlight 2s ease-in-out' : 'none'
//               }}
//             >
//               {/* Device Color Strip */}
//               <div 
//                 className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg"
//                 style={{ 
//                   backgroundColor: typeColor,
//                   animation: 'deviceBlink 1.5s ease-in-out infinite'
//                 }}
//               />
              
//               <div className="flex items-center space-x-3 pl-4 min-w-0 flex-1">
//                 {/* Device Icon with Background and Pulsing Dot for Latest */}
//                 <div className="relative">
//                   <div className={`p-1.5 rounded-full ${typeBgColor}`}>
//                     {getPunchTypeIcon(punch.type)}
//                   </div>
//                   {isLatest && (
//                     <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
//                       <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
//                       <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
//                     </span>
//                   )}
//                 </div>
                
//                 {/* Time */}
//                 <span className={`text-sm font-medium flex-shrink-0 ${
//                   darkMode ? 'text-gray-200' : 'text-gray-900'
//                 }`}>
//                   {punch.time}
//                 </span>
                
//                 {/* Employee Info */}
//                 <div className="min-w-0 flex-1">
//                   <div className="flex items-center gap-2">
//                     <p className={`text-sm font-medium truncate ${
//                       darkMode ? 'text-white' : 'text-gray-900'
//                     }`}>
//                       {punch.name}
//                     </p>
//                     {punch.timestamp && (
//                       <span className={`text-[10px] px-1.5 py-0.5 rounded-full whitespace-nowrap ${
//                         darkMode ? 'bg-gray-600 text-gray-300' : 'bg-gray-200 text-gray-600'
//                       }`}>
//                         {getTimeAgo(punch.timestamp)}
//                       </span>
//                     )}
//                   </div>
                  
//                   {/* Details Row */}
//                   <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mt-0.5">
//                     <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
//                       {punch.empCode}
//                     </span>
//                     <span className="text-gray-400">•</span>
//                     <span className="truncate max-w-[100px] text-gray-500">
//                       {punch.department}
//                     </span>
//                     <span className="text-gray-400">•</span>
//                     <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
//                       {punch.type}
//                     </span>
//                   </div>
//                 </div>
//               </div>
              
//               {/* Actions */}
//               <button className={`p-1.5 rounded-lg transition-colors flex-shrink-0 ml-2 ${
//                 darkMode 
//                   ? 'hover:bg-gray-600 text-gray-400' 
//                   : 'hover:bg-gray-200 text-gray-400'
//               }`}>
//                 <MoreVertical className="w-3.5 h-3.5" />
//               </button>
//             </div>
//           );
//         })}
//       </div>
      
//       {/* View All Button */}
//       {displayPunches.length > 0 && (
//         <button 
//           onClick={onViewAllClick}
//           className={`w-full mt-4 text-sm font-medium py-3 rounded-lg transition-colors ${
//             darkMode 
//               ? 'text-blue-400 hover:text-blue-300 hover:bg-gray-700' 
//               : 'text-blue-600 hover:text-blue-700 hover:bg-blue-50'
//           }`}
//         >
//           View All {displayPunches.length} Punches →
//         </button>
//       )}

//       {/* Custom Styles */}
//       <style>{`
//         @keyframes deviceBlink {
//           0%, 100% { opacity: 1; }
//           50% { opacity: 0.4; }
//         }
        
//         @keyframes pulseHighlight {
//           0% { 
//             box-shadow: 0 0 0 0 ${darkMode ? 'rgba(59, 130, 246, 0.7)' : 'rgba(59, 130, 246, 0.5)'};
//           }
//           50% { 
//             box-shadow: 0 0 0 10px rgba(59, 130, 246, 0);
//           }
//           100% { 
//             box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
//           }
//         }
        
//         .custom-scrollbar::-webkit-scrollbar {
//           width: 4px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-track {
//           background: ${darkMode ? '#374151' : '#f1f1f1'};
//           border-radius: 4px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-thumb {
//           background: ${darkMode ? '#4B5563' : '#888'};
//           border-radius: 4px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-thumb:hover {
//           background: ${darkMode ? '#6B7280' : '#555'};
//         }
//       `}</style>
//     </div>
//   );
// };

// export default RecentPunchesCard;

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { 
  Clock, MoreVertical, Fingerprint, Smartphone, UserCheck, 
  RefreshCw, Bell, Activity, Wifi
} from 'lucide-react';
import { ATTENDANCE_TYPES } from '../../constants/index';

// Fast punch generator - optimized for performance
const generateRecentPunchesFast = (() => {
  // Pre-calculate time strings for better performance
  const timeStrings = Array.from({ length: 24 * 60 }, (_, i) => {
    const hour = Math.floor(i / 60);
    const minute = i % 60;
    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
  });
  
  return (employees, count = 20) => {
    if (!employees?.length) return [];
    
    // Fast filter without creating intermediate array
    const activeEmployees = [];
    for (let i = 0; i < employees.length; i++) {
      if (employees[i].status === 'ACTIVE') { // Using string directly for speed
        activeEmployees.push(employees[i]);
      }
    }
    
    if (activeEmployees.length === 0) return [];
    
    const now = Date.now();
    const result = [];
    const maxIndex = activeEmployees.length - 1;
    const punchCount = Math.min(count, activeEmployees.length);
    
    // Use Set for faster duplicate checking
    const usedEmpCodes = new Set();
    
    // Generate punches using while loop (faster than forEach)
    let i = 0;
    while (i < punchCount) {
      const randomIndex = Math.floor(Math.random() * maxIndex);
      const employee = activeEmployees[randomIndex];
      
      // Skip duplicates
      if (usedEmpCodes.has(employee.empCode)) continue;
      usedEmpCodes.add(employee.empCode);
      
      // Use pre-calculated time string
      const timeIndex = Math.floor(Math.random() * timeStrings.length);
      
      result.push({
        id: `${employee.empCode}-${now}-${i}`,
        time: timeStrings[timeIndex],
        empCode: employee.empCode,
        name: employee.name,
        type: employee.attendanceType,
        department: employee.department,
        timestamp: now - (i * 60000) // Each punch 1 minute apart
      });
      i++;
    }
    
    // Quick sort using insertion sort for small arrays (faster for < 50 items)
    for (let i = 1; i < result.length; i++) {
      const key = result[i];
      let j = i - 1;
      while (j >= 0 && result[j].timestamp < key.timestamp) {
        result[j + 1] = result[j];
        j--;
      }
      result[j + 1] = key;
    }
    
    return result;
  };
})();

const RecentPunchesCard = ({ 
  employees = [], // Add employees prop
  punches: externalPunches, // Keep for backward compatibility
  darkMode = false,
  onViewAllClick = () => {},
  refreshInterval = 5000,
  maxPunches = 20,
  useFastGeneration = true // Toggle for fast generation
}) => {
  const [displayPunches, setDisplayPunches] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [liveIndicator, setLiveIndicator] = useState(true);
  const [newPunchId, setNewPunchId] = useState(null);
  
  const scrollRef = useRef(null);
  const prevPunchesRef = useRef([]);
  const refreshTimeoutRef = useRef(null);
  const animationFrameRef = useRef(null);

  // Memoize the punch generation function
  const generatePunches = useCallback(() => {
    if (useFastGeneration && employees?.length > 0) {
      return generateRecentPunchesFast(employees, maxPunches);
    }
    return externalPunches || [];
  }, [employees, externalPunches, maxPunches, useFastGeneration]);

  // Optimized update function using requestAnimationFrame
  const updatePunches = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    
    animationFrameRef.current = requestAnimationFrame(() => {
      const newPunches = generatePunches();
      
      if (newPunches.length > 0) {
        // Fast ID comparison using Set
        const prevIds = new Set(prevPunchesRef.current.map(p => p.id || p.time + p.empCode));
        const newPunchesList = newPunches.filter(p => !prevIds.has(p.id || p.time + p.empCode));
        
        if (newPunchesList.length > 0) {
          setNewPunchId(newPunchesList[0].id || newPunchesList[0].time + newPunchesList[0].empCode);
          
          if (scrollRef.current) {
            scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
          }
          
          // Clear previous timeout
          if (refreshTimeoutRef.current) {
            clearTimeout(refreshTimeoutRef.current);
          }
          
          refreshTimeoutRef.current = setTimeout(() => setNewPunchId(null), 3000);
        }
        
        setDisplayPunches(newPunches);
        setLastUpdated(new Date());
        prevPunchesRef.current = newPunches;
      }
      
      setIsRefreshing(false);
      animationFrameRef.current = null;
    });
  }, [generatePunches]);

  // Initial data load
  useEffect(() => {
    updatePunches();
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
      }
    };
  }, [updatePunches]);

  // Auto-refresh with cleanup
  useEffect(() => {
    const interval = setInterval(() => {
      setIsRefreshing(true);
      updatePunches();
    }, refreshInterval);

    return () => {
      clearInterval(interval);
    };
  }, [refreshInterval, updatePunches]);

  // Live indicator pulse
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveIndicator(prev => !prev);
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);

  const refreshPunches = useCallback(() => {
    setIsRefreshing(true);
    updatePunches();
  }, [updatePunches]);

  // Rest of the helper functions remain the same
  const getPunchTypeColor = (type) => {
    switch(type) {
      case ATTENDANCE_TYPES.BIOMETRIC:
        return darkMode ? '#60A5FA' : '#3B82F6';
      case ATTENDANCE_TYPES.MOBILE:
        return darkMode ? '#4ADE80' : '#22C55E';
      case ATTENDANCE_TYPES.MANUAL:
        return darkMode ? '#FBBF24' : '#EAB308';
      default:
        return darkMode ? '#9CA3AF' : '#6B7280';
    }
  };

  const getPunchTypeBgColor = (type) => {
    switch(type) {
      case ATTENDANCE_TYPES.BIOMETRIC:
        return darkMode ? 'bg-blue-500/20' : 'bg-blue-100';
      case ATTENDANCE_TYPES.MOBILE:
        return darkMode ? 'bg-green-500/20' : 'bg-green-100';
      case ATTENDANCE_TYPES.MANUAL:
        return darkMode ? 'bg-yellow-500/20' : 'bg-yellow-100';
      default:
        return darkMode ? 'bg-gray-500/20' : 'bg-gray-100';
    }
  };

  const getPunchTypeIcon = (type) => {
    const iconColor = darkMode ? 'text-gray-300' : 'text-gray-600';
    
    switch(type) {
      case ATTENDANCE_TYPES.BIOMETRIC:
        return <Fingerprint className={`w-3 h-3 ${iconColor}`} />;
      case ATTENDANCE_TYPES.MOBILE:
        return <Smartphone className={`w-3 h-3 ${iconColor}`} />;
      case ATTENDANCE_TYPES.MANUAL:
        return <UserCheck className={`w-3 h-3 ${iconColor}`} />;
      default:
        return <Clock className={`w-3 h-3 ${iconColor}`} />;
    }
  };

  const getTimeAgo = (timestamp) => {
    if (!timestamp) return '';
    
    const now = Date.now();
    const diffSeconds = Math.floor((now - timestamp) / 1000);
    
    if (diffSeconds < 10) return 'Just now';
    if (diffSeconds < 60) return `${diffSeconds}s ago`;
    
    const diffMinutes = Math.floor(diffSeconds / 60);
    if (diffMinutes === 1) return '1m ago';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours === 1) return '1h ago';
    if (diffHours < 24) return `${diffHours}h ago`;
    
    return new Date(timestamp).toLocaleDateString();
  };

  const isNewPunch = useCallback((punch) => {
    const punchId = punch.id || punch.time + punch.empCode;
    return punchId === newPunchId;
  }, [newPunchId]);

  // Empty state
  if (!displayPunches || displayPunches.length === 0) {
    return (
      <div className={`p-4 sm:p-6 rounded-xl shadow-sm border ${
        darkMode 
          ? 'bg-gray-800 border-gray-700' 
          : 'bg-white border-gray-100'
      }`}>
        <div className="flex justify-between items-center mb-4">
          <h2 className={`text-base sm:text-lg font-semibold ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Recent Punches
          </h2>
          <button
            onClick={refreshPunches}
            disabled={isRefreshing}
            className={`text-xs px-2 py-1 rounded transition-colors flex items-center space-x-1 ${
              darkMode 
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            } ${isRefreshing ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span className="hidden xs:inline">Refresh</span>
          </button>
        </div>
        
        <div className={`text-center py-12 ${
          darkMode ? 'text-gray-400' : 'text-gray-500'
        }`}>
          <Activity className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No recent punches available</p>
          <p className="text-xs mt-2">Waiting for live data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-4 sm:p-6 rounded-xl shadow-sm border ${
      darkMode 
        ? 'bg-gray-800 border-gray-700' 
        : 'bg-white border-gray-100'
    }`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-4">
        <div className="flex items-center space-x-2">
          <h2 className={`text-base sm:text-lg font-semibold ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Recent Punches
          </h2>
          <div className="flex items-center space-x-1">
            <div className={`w-2 h-2 rounded-full ${liveIndicator ? 'bg-green-500' : 'bg-green-300'} transition-colors duration-300`} />
            <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              LIVE
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className={`flex items-center space-x-1 text-xs px-2 py-1 rounded ${
            darkMode 
              ? 'bg-gray-700 text-gray-300' 
              : 'bg-gray-100 text-gray-600'
          }`}>
            <Wifi className="w-3 h-3" />
            <span>Connected</span>
          </div>
          
          <button
            onClick={refreshPunches}
            disabled={isRefreshing}
            className={`text-xs px-2 py-1 rounded transition-colors flex items-center space-x-1 ${
              darkMode 
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            } ${isRefreshing ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span className="hidden xs:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* Last Updated */}
      <div className={`text-xs mb-3 flex flex-wrap justify-between items-center ${
        darkMode ? 'text-gray-400' : 'text-gray-500'
      }`}>
        <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
        <span className="flex items-center space-x-1">
          <Bell className="w-3 h-3" />
          <span>{displayPunches.length} today</span>
        </span>
      </div>
      
      {/* Punches List */}
      <div 
        ref={scrollRef}
        className="space-y-2 max-h-[500px] overflow-y-auto custom-scrollbar pr-1 scroll-smooth"
      >
        {displayPunches.map((punch, index) => {
          const isLatest = index === 0;
          const isNew = isNewPunch(punch);
          const typeColor = getPunchTypeColor(punch.type);
          const typeBgColor = getPunchTypeBgColor(punch.type);
          
          return (
            <div 
              key={punch.id || index} 
              className={`
                relative flex items-center justify-between p-3 rounded-lg 
                transition-all duration-300
                ${darkMode 
                  ? 'bg-gray-700/50 hover:bg-gray-700' 
                  : 'bg-gray-50 hover:bg-gray-100'
                }
                ${isNew ? 'shadow-lg' : ''}
              `}
              style={{
                animation: isNew ? 'pulseHighlight 2s ease-in-out' : 'none'
              }}
            >
              {/* Device Color Strip */}
              <div 
                className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg"
                style={{ 
                  backgroundColor: typeColor,
                  animation: 'deviceBlink 1.5s ease-in-out infinite'
                }}
              />
              
              <div className="flex items-center space-x-3 pl-4 min-w-0 flex-1">
                {/* Device Icon */}
                <div className="relative">
                  <div className={`p-1.5 rounded-full ${typeBgColor}`}>
                    {getPunchTypeIcon(punch.type)}
                  </div>
                  {isLatest && (
                    <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
                    </span>
                  )}
                </div>
                
                {/* Time */}
                <span className={`text-sm font-medium flex-shrink-0 ${
                  darkMode ? 'text-gray-200' : 'text-gray-900'
                }`}>
                  {punch.time}
                </span>
                
                {/* Employee Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm font-medium truncate ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {punch.name}
                    </p>
                    {punch.timestamp && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full whitespace-nowrap ${
                        darkMode ? 'bg-gray-600 text-gray-300' : 'bg-gray-200 text-gray-600'
                      }`}>
                        {getTimeAgo(punch.timestamp)}
                      </span>
                    )}
                  </div>
                  
                  {/* Details */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mt-0.5">
                    <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                      {punch.empCode}
                    </span>
                    <span className="text-gray-400">•</span>
                    <span className="truncate max-w-[100px] text-gray-500">
                      {punch.department}
                    </span>
                    <span className="text-gray-400">•</span>
                    <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                      {punch.type}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Actions */}
              <button className={`p-1.5 rounded-lg transition-colors flex-shrink-0 ml-2 ${
                darkMode 
                  ? 'hover:bg-gray-600 text-gray-400' 
                  : 'hover:bg-gray-200 text-gray-400'
              }`}>
                <MoreVertical className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
      
      {/* View All Button */}
      {displayPunches.length > 0 && (
        <button 
          onClick={onViewAllClick}
          className={`w-full mt-4 text-sm font-medium py-3 rounded-lg transition-colors ${
            darkMode 
              ? 'text-blue-400 hover:text-blue-300 hover:bg-gray-700' 
              : 'text-blue-600 hover:text-blue-700 hover:bg-blue-50'
          }`}
        >
          View All {displayPunches.length} Punches →
        </button>
      )}

      {/* Styles */}
      <style>{`
        @keyframes deviceBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        
        @keyframes pulseHighlight {
          0% { box-shadow: 0 0 0 0 ${darkMode ? 'rgba(59, 130, 246, 0.7)' : 'rgba(59, 130, 246, 0.5)'}; }
          50% { box-shadow: 0 0 0 10px rgba(59, 130, 246, 0); }
          100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
        }
        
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

export default RecentPunchesCard;