import React from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';

export const Toast = () => {
  const { toast, showToast } = useTaskContext();

  if (!toast) return null;

  const bgColors = {
    success: 'bg-emerald-600 border-emerald-700 text-white',
    error: 'bg-rose-600 border-rose-700 text-white',
    warning: 'bg-amber-600 border-amber-700 text-white',
    info: 'bg-blue-600 border-blue-700 text-white'
  };

  const icons = {
    success: <CheckCircle className="w-5 h-5" />,
    error: <AlertCircle className="w-5 h-5" />,
    warning: <AlertTriangle className="w-5 h-5" />,
    info: <Info className="w-5 h-5" />
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-bounce-short">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-xl border ${bgColors[toast.type] || bgColors.info}`}>
        {icons[toast.type] || icons.info}
        <span className="font-medium text-sm">{toast.message}</span>
        <button 
          onClick={() => showToast(null)}
          className="ml-2 hover:opacity-80 p-1 rounded focus:outline-none"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
