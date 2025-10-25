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
    <div className="flex gap-4 mt-8">
      {currentStep > 1 && (
        <Button
          variant="outlined"
          startIcon={<ArrowBackIcon />}
          onClick={onBack}
          className="flex-1 transition-all duration-300 hover:scale-105 border-gray-300 hover:border-blue-500 text-gray-600 hover:text-blue-600"
          sx={{
            borderRadius: '12px',
            padding: '12px 24px',
            textTransform: 'none',
            fontSize: '16px',
            fontWeight: 600,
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
          className="flex-1 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
          sx={{
            borderRadius: '12px',
            padding: '12px 24px',
            textTransform: 'none',
            fontSize: '16px',
            fontWeight: 600,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
              transform: 'translateY(-2px)',
            },
            '&:disabled': {
              background: '#9ca3af',
            }
          }}
        >
          {t('next')}
        </Button>
      ) : (
        <Button
          variant="contained"
          endIcon={<SendIcon />}
          onClick={onSubmit}
          disabled={!isValid}
          className="flex-1 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
          sx={{
            borderRadius: '12px',
            padding: '12px 24px',
            textTransform: 'none',
            fontSize: '16px',
            fontWeight: 600,
            background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #38a169 0%, #48bb78 100%)',
              transform: 'translateY(-2px)',
            },
            '&:disabled': {
              background: '#9ca3af',
            }
          }}
        >
          {t('submit')}
        </Button>
      )}
    </div>
  );
};

export default NavigationButtons;