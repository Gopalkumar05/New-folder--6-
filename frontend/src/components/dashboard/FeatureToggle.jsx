// components/FeatureToggle.jsx
import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

const FeatureToggle = ({ feature, label, isEnabled, onToggle }) => {
  return (
    <button
      onClick={() => onToggle(feature)}
      className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm transition-all ${
        isEnabled 
          ? 'bg-blue-50 text-blue-600 hover:bg-blue-100' 
          : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
      }`}
    >
      {isEnabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
};

export default FeatureToggle;