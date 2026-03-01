// import React from 'react';

// const NotPermitted = () => {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-800 flex items-center justify-center p-4">
//       <div className="max-w-md w-full">
//         {/* Main Card */}
//         <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
          
//           {/* Icon Header */}
//           <div className="bg-red-500/20 p-6 flex justify-center">
//             <div className="relative">
//               {/* Animated rings */}
//               <div className="absolute inset-0 rounded-full bg-red-500/30 animate-ping"></div>
//               <div className="absolute inset-0 rounded-full bg-red-500/20 animate-pulse delay-75"></div>
//               {/* Main icon */}
//               <div className="relative bg-red-500 rounded-full p-5 shadow-xl">
//                 <svg 
//                   xmlns="http://www.w3.org/2000/svg" 
//                   className="h-14 w-14 text-white" 
//                   fill="none" 
//                   viewBox="0 0 24 24" 
//                   stroke="currentColor" 
//                   strokeWidth={2}
//                 >
//                   <path 
//                     strokeLinecap="round" 
//                     strokeLinejoin="round" 
//                     d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" 
//                   />
//                 </svg>
//               </div>
//             </div>
//           </div>

//           {/* Content */}
//           <div className="p-8 text-center space-y-6">
//             <h1 className="text-4xl font-black text-white tracking-tight">
//               Access <span className="text-red-400">Denied</span>
//             </h1>
            
//             <div className="space-y-2">
//               <p className="text-gray-200 text-lg font-medium">
//                 You are not permitted to use this functionality.
//               </p>
//               <p className="text-gray-300 text-sm">
//                 This area is restricted. If you believe this is an error, please contact your administrator.
//               </p>
//             </div>

//             {/* Divider */}
//             <div className="border-t border-white/20 my-6"></div>

//             {/* Action Buttons */}
//             <div className="flex flex-col sm:flex-row gap-3 justify-center">
//               <button 
//                 onClick={() => window.history.back()} 
//                 className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold transition-all duration-200 border border-white/30 hover:border-white/40 shadow-lg flex items-center justify-center gap-2"
//               >
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
//                   <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
//                 </svg>
//                 <span>Go Back</span>
//               </button>
              
//               <button 
//                 onClick={() => window.location.href = '/'} 
//                 className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
//               >
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
//                   <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
//                 </svg>
//                 <span>Home</span>
//               </button>
//             </div>

//             {/* Support Link */}
//             <p className="text-xs text-gray-400 pt-4">
//               Need help? <a href="#" className="text-purple-300 hover:text-purple-200 underline decoration-dotted">Contact Support</a>
//             </p>
//           </div>
//         </div>

//         {/* Decorative Elements */}
//         <div className="flex justify-center gap-2 mt-6">
//           <div className="w-2 h-2 rounded-full bg-white/30"></div>
//           <div className="w-2 h-2 rounded-full bg-white/50"></div>
//           <div className="w-2 h-2 rounded-full bg-white/30"></div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NotPermitted;

import React from "react";
import { ShieldX } from "lucide-react";

const NotPermitted = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-red-100 px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 max-w-md w-full text-center animate-fadeIn">
        
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-red-100 p-4 rounded-full">
            <ShieldX className="text-red-600 w-10 h-10" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-3">
          Access Denied
        </h1>

        {/* Message */}
        <p className="text-gray-600 mb-6">
          You are not permitted to access this page.  
          Please contact your administrator if you believe this is a mistake.
        </p>

        {/* Button */}
        <button
          onClick={() => window.history.back()}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-lg transition duration-300"
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default NotPermitted;