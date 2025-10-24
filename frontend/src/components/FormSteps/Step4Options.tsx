// src/components/FormSteps/Step4Options.tsx
// ============================================================================
import React from 'react';
import { FormGroup, FormControlLabel, Checkbox, FormHelperText } from '@mui/material';
import { useTranslation } from '../../i18n/useTranslation';

interface Step4Props {
  value: string[];
  onChange: (value: string[]) => void;
  error?: string;
}

const Step4Options: React.FC<Step4Props> = ({ value, onChange, error }) => {
  const { t } = useTranslation();
  const options = t('step4_options') as string[];

  const handleToggle = (option: string) => {
    const currentValue = value || [];
    const newValue = currentValue.includes(option)
      ? currentValue.filter(item => item !== option)
      : [...currentValue, option];

    if (newValue.length <= 5) {
      onChange(newValue);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">
        {t('step4_title')}
      </h2>

      <p className="text-gray-600 mb-4">{t('step4_label')}</p>

      <FormGroup>
        {options.map((option) => (
          <FormControlLabel
            key={option}
            control={
              <Checkbox
                checked={(value || []).includes(option)}
                onChange={() => handleToggle(option)}
                disabled={(value || []).length >= 5 && !(value || []).includes(option)}
              />
            }
            label={option}
          />
        ))}
      </FormGroup>

      {error && <FormHelperText error>{error}</FormHelperText>}

      <p className="text-sm text-gray-500">
        Selected: {(value || []).length} / 5
      </p>
    </div>
  );
};

export default Step4Options;