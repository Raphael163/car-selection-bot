// src/components/NavigationButtons.tsx
// ============================================================================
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
    <div className="flex gap-3 mt-6">
      {currentStep > 1 && (
        <Button
          variant="outlined"
          startIcon={<ArrowBackIcon />}
          onClick={onBack}
          className="flex-1"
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
          className="flex-1"
        >
          {t('next')}
        </Button>
      ) : (
        <Button
          variant="contained"
          endIcon={<SendIcon />}
          onClick={onSubmit}
          disabled={!isValid}
          className="flex-1"
        >
          {t('submit')}
        </Button>
      )}
    </div>
  );
};

export default NavigationButtons;