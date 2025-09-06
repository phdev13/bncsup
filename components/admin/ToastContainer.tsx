import React from 'react';
import { useToast } from '../../context/ToastContext';
import { CheckCircleIcon, XMarkIcon } from '../icons';

const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed top-5 right-5 z-50 space-y-3 w-full max-w-sm">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`flex items-center justify-between p-4 rounded-md shadow-lg animate-fade-in ${
            toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'
          } text-white`}
        >
          <div className="flex items-center gap-3">
            <CheckCircleIcon className="w-6 h-6" />
            <p className="font-semibold">{toast.message}</p>
          </div>
          <button onClick={() => removeToast(toast.id)} className="p-1 rounded-full hover:bg-white/20 transition-colors">
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
