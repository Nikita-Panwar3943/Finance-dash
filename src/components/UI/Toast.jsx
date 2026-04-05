import React, { useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

const toastVariants = {
  success: {
    icon: CheckCircle,
    className: 'bg-success text-success-foreground border-success/20'
  },
  error: {
    icon: AlertCircle,
    className: 'bg-destructive text-destructive-foreground border-destructive/20'
  },
  info: {
    icon: Info,
    className: 'bg-primary text-primary-foreground border-primary/20'
  }
};

const Toast = ({ message, type = 'info', isOpen, onClose, duration = 3000 }) => {
  const { icon: Icon, className } = toastVariants[type];

  useEffect(() => {
    if (isOpen && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [isOpen, duration, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-down">
      <div className={`flex items-center gap-3 p-4 rounded-lg border shadow-lg ${className} min-w-[300px]`}>
        <Icon className="h-5 w-5 flex-shrink-0" />
        <p className="text-sm font-medium flex-1">{message}</p>
        <button
          onClick={onClose}
          className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </button>
      </div>
    </div>
  );
};

export { Toast };
