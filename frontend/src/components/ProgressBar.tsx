import React from 'react';
import { useTranslation } from '../i18n/useTranslation';
import { Box, Tooltip } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

const stepLabels = [
  { icon: '🚗', label: 'Car' },
  { icon: '🎨', label: 'Color' },
  { icon: '💺', label: 'Interior' },
  { icon: '⚙️', label: 'Options' },
  { icon: '💰', label: 'Budget' },
  { icon: '📅', label: 'Year' },
  { icon: '⭐', label: 'Priority' },
  { icon: '📝', label: 'Notes' },
  { icon: '📞', label: 'Contact' },
];

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  const { t } = useTranslation();
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full mb-8">
      {/* Progress header with animated percentage */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-600">
            {t('step')} {currentStep} {t('of')} {totalSteps}
          </span>
          <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-xs font-bold rounded-full shadow-md animate-pulse">
            {stepLabels[currentStep - 1]?.label}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Progress</span>
          <span className="text-lg font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            {Math.round(progress)}%
          </span>
        </div>
      </div>

      {/* Enhanced progress bar with gradient and animation */}
      <div className="relative w-full bg-gradient-to-r from-gray-100 to-gray-200 rounded-full h-4 shadow-inner overflow-hidden border border-gray-200">
        <div
          className="h-4 rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-green-400 transition-all duration-700 ease-out relative overflow-hidden"
          style={{
            width: `${progress}%`,
            backgroundSize: '200% 100%',
            animation: 'shimmer 3s infinite'
          }}
        >
          {/* Shine effect */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
            style={{
              animation: 'slide 2s infinite',
            }}
          />
        </div>
      </div>

      {/* Step indicators with icons and labels */}
      <div className="flex justify-between mt-4 px-1">
        {Array.from({ length: totalSteps }).map((_, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          const isUpcoming = stepNumber > currentStep;

          return (
            <Tooltip
              key={index}
              title={`${stepLabels[index]?.label || `Step ${stepNumber}`}`}
              arrow
              placement="bottom"
            >
              <div className="flex flex-col items-center gap-1 cursor-pointer group">
                {/* Step icon/indicator */}
                <div
                  className={`
                    flex items-center justify-center
                    transition-all duration-500 transform
                    ${isCurrent ? 'scale-125' : 'scale-100'}
                    ${isCompleted ? 'text-green-500' : ''}
                    ${isCurrent ? 'text-blue-600' : ''}
                    ${isUpcoming ? 'text-gray-300' : ''}
                  `}
                >
                  {isCompleted && (
                    <CheckCircleIcon
                      className="animate-bounce"
                      sx={{ fontSize: 24 }}
                    />
                  )}
                  {isCurrent && (
                    <FiberManualRecordIcon
                      className="animate-pulse"
                      sx={{ fontSize: 24 }}
                    />
                  )}
                  {isUpcoming && (
                    <RadioButtonUncheckedIcon
                      sx={{ fontSize: 20 }}
                    />
                  )}
                </div>

                {/* Step emoji/label (only show for current and nearby steps on mobile) */}
                <span
                  className={`
                    text-xs transition-all duration-300
                    ${isCurrent ? 'opacity-100 scale-110 font-bold' : 'opacity-60'}
                    hidden md:block
                  `}
                >
                  {stepLabels[index]?.icon}
                </span>
              </div>
            </Tooltip>
          );
        })}
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes slide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
      `}</style>
    </div>
  );
};

export default ProgressBar;