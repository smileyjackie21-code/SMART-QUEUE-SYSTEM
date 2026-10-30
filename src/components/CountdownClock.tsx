import React from 'react';

interface CountdownClockProps {
  totalSeconds: number;
  initialSeconds?: number;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showRing?: boolean;
  label?: string;
}

export const CountdownClock: React.FC<CountdownClockProps> = ({
  totalSeconds,
  initialSeconds = 600,
  size = 'md',
  showRing = false,
  label,
}) => {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const progressPercent = Math.min(
    100,
    Math.max(0, initialSeconds > 0 ? ((initialSeconds - safeSeconds) / initialSeconds) * 100 : 0)
  );

  if (showRing) {
    const radius = size === 'lg' || size === 'hero' ? 64 : 44;
    const strokeWidth = size === 'hero' ? 8 : 6;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

    return (
      <div className="relative flex flex-col items-center justify-center">
        <svg
          className="transform -rotate-90"
          width={(radius + strokeWidth) * 2}
          height={(radius + strokeWidth) * 2}
        >
          <defs>
            <linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          {/* Background Track */}
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Active Gradient Stroke */}
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            stroke="url(#timerGrad)"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-linear"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span
            className={`font-display font-bold tracking-tight text-[#F8FAFC] tabular-nums ${
              size === 'hero' ? 'text-4xl' : size === 'lg' ? 'text-3xl' : 'text-2xl'
            }`}
          >
            {formatted}
          </span>
          {label && (
            <span className="text-[11px] text-[#94A3B8] font-medium tracking-wide uppercase mt-0.5">
              {label}
            </span>
          )}
        </div>
      </div>
    );
  }

  // Plain Text Tabular Display
  const textClass = {
    sm: 'text-lg font-bold',
    md: 'text-2xl font-bold',
    lg: 'text-4xl font-bold tracking-tight',
    hero: 'text-5xl md:text-6xl font-bold tracking-tight',
  }[size];

  return (
    <div className="inline-flex flex-col">
      <span className={`font-display text-[#F8FAFC] tabular-nums ${textClass}`}>
        {formatted}
      </span>
      {label && <span className="text-xs text-[#94A3B8] mt-0.5">{label}</span>}
    </div>
  );
};
