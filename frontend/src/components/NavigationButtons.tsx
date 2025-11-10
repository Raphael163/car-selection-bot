import React from 'react';
import { useTranslation } from '../i18n/useTranslation';
import { Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SendIcon from '@mui/icons-material/Send';

interface NavigationButtonsProps {
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onBack: () => void;
  onSubmit: () => void;
  isValid: boolean;
}

const NavigationButtons: React.FC<NavigationButtonsProps> = ({
  currentStep,
  totalSteps,
  onNext,
  onBack,
  onSubmit,
  isValid
}) => {
  const { t } = useTranslation();
  const isLastStep = currentStep === totalSteps;

  return (
    <div className="flex gap-4 mt-8 animate-slideIn">
      {currentStep > 1 && (
        <Button
          variant="outlined"
          startIcon={<ArrowBackIcon />}
          onClick={onBack}
          className="flex-1 transition-all duration-300 hover:scale-105 border-gray-300 hover:border-blue-500 text-gray-600 hover:text-blue-600"
          sx={{
            borderRadius: '12px',
            padding: '14px 28px',
            textTransform: 'none',
            fontSize: '16px',
            fontWeight: 600,
            borderWidth: '2px',
            '&:hover': {
              borderWidth: '2px',
              transform: 'translateY(-2px)',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.2)',
            },
          }}
        >
          {t('back')}
        </Button>
      )}

      {!isLastStep ? (
        <Button
          variant="contained"
          endIcon={<ArrowForwardIcon />}
          onClick={onNext}
          disabled={!isValid}
          className="flex-1 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl relative overflow-hidden"
          sx={{
            borderRadius: '12px',
            padding: '14px 28px',
            textTransform: 'none',
            fontSize: '16px',
            fontWeight: 600,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            position: 'relative',
            overflow: 'hidden',
            '&:hover': {
              background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
              transform: 'translateY(-2px)',
              boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
            },
            '&:disabled': {
              background: '#9ca3af',
            },
            '&::before': {
              content: '""',
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '0',
              height: '0',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.3)',
              transform: 'translate(-50%, -50%)',
              transition: 'width 0.6s, height 0.6s',
            },
            '&:active::before': {
              width: '300px',
              height: '300px',
            },
          }}
        >
          {t('next')}
        </Button>
      ) : (
        <Button
          variant="contained"
          endIcon={<SendIcon className="animate-bounce" />}
          onClick={onSubmit}
          disabled={!isValid}
          className="flex-1 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl animate-pulse"
          sx={{
            borderRadius: '12px',
            padding: '14px 28px',
            textTransform: 'none',
            fontSize: '16px',
            fontWeight: 600,
            background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
            position: 'relative',
            overflow: 'hidden',
            '&:hover': {
              background: 'linear-gradient(135deg, #38a169 0%, #48bb78 100%)',
              transform: 'translateY(-2px)',
              boxShadow: '0 8px 24px rgba(72, 187, 120, 0.4)',
            },
            '&:disabled': {
              background: '#9ca3af',
            },
            '&::before': {
              content: '""',
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '0',
              height: '0',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.3)',
              transform: 'translate(-50%, -50%)',
              transition: 'width 0.6s, height 0.6s',
            },
            '&:active::before': {
              width: '300px',
              height: '300px',
            },
          }}
        >
          {t('submit')}
        </Button>
      )}
    </div>
  );
};

export default NavigationButtons;