import React from 'react';

const Progress = React.forwardRef(({ className = '', value, max = 100, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={`relative h-4 w-full overflow-hidden rounded-full bg-secondary ${className}`}
      {...props}
    >
      <div
        className="h-full bg-primary transition-all duration-300 ease-in-out"
        style={{ width: `${Math.min(Math.max(value, 0), max)}%` }}
      />
    </div>
  );
});

Progress.displayName = 'Progress';

export { Progress };
