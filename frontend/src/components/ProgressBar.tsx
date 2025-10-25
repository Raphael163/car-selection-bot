import React from 'react';
import { useTranslation } from '../i18n/useTranslation';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  const { t } = useTranslation();
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-medium text-gray-600">
          {t('step')} {currentStep} {t('of')} {totalSteps}
        </span>
        <span className="text-sm font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
          {Math.round(progress)}%
        </span>
      </div>

      {/* Modern progress bar with gradient and animation */}
      <div className="w-full bg-gray-100 rounded-full h-3 shadow-inner overflow-hidden">
        <div
          className="h-3 rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-green-400 transition-all duration-700 ease-out transform hover:scale-105"
          style={{
            width: `${progress}%`,
            backgroundSize: '200% 100%',
            animation: 'shimmer 2s infinite'
          }}
        />
      </div>

      {/* Steps indicators */}
      <div className="flex justify-between mt-2">
        {Array.from({ length: totalSteps }).map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-500 ${
              index + 1 <= currentStep
                ? 'bg-blue-500 scale-125 shadow-lg'
                : 'bg-gray-300'
            }`}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  );
};

export default ProgressBar;