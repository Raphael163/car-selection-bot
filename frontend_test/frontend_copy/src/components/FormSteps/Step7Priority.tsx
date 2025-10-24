import React from 'react';
import { FormGroup, FormControlLabel, Checkbox, FormHelperText } from '@mui/material';
import { useTranslation } from '../../i18n/useTranslation';

interface Step7Props {
  value: string[];
  onChange: (value: string[]) => void;
  error?: string;
}

const Step7Priority: React.FC<Step7Props> = ({ value, onChange, error }) => {
  const { t } = useTranslation();
  const priorities = t('step7_options') as string[];

  const handleToggle = (priority: string) => {
    const currentValue = value || [];
    const newValue = currentValue.includes(priority)
      ? currentValue.filter(item => item !== priority)
      : [...currentValue, priority];

    if (newValue.length <= 2) {
      onChange(newValue);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">
        {t('step7_title')}
      </h2>

      <p className="text-gray-600 mb-4">{t('step7_label')}</p>

      <FormGroup>
        {priorities.map((priority) => (
          <FormControlLabel
            key={priority}
            control={
              <Checkbox
                checked={(value || []).includes(priority)}
                onChange={() => handleToggle(priority)}
                disabled={(value || []).length >= 2 && !(value || []).includes(priority)}
              />
            }
            label={priority}
          />
        ))}
      </FormGroup>

      {error && <FormHelperText error>{error}</FormHelperText>}

      <p className="text-sm text-gray-500">
        Selected: {(value || []).length} / 2
      </p>
    </div>
  );
};

export default Step7Priority;