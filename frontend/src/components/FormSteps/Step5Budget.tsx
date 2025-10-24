import React from 'react';
import { TextField, FormGroup, FormControlLabel, Checkbox } from '@mui/material';
import { useTranslation } from '../../i18n/useTranslation';

interface Step5Props {
  value: number;
  budgetInclude: string[];
  onChange: (value: number) => void;
  onBudgetIncludeChange: (value: string[]) => void;
  error?: string;
}

const Step5Budget: React.FC<Step5Props> = ({
  value,
  budgetInclude,
  onChange,
  onBudgetIncludeChange,
  error
}) => {
  const { t } = useTranslation();
  const includeOptions = t('step5_include_options') as string[];

  const handleIncludeToggle = (option: string) => {
    const current = budgetInclude || [];
    const newValue = current.includes(option)
      ? current.filter(item => item !== option)
      : [...current, option];
    onBudgetIncludeChange(newValue);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">
        {t('step5_title')}
      </h2>

      <TextField
        label={t('step5_label')}
        placeholder={t('step5_placeholder')}
        type="number"
        value={value || ''}
        onChange={(e) => onChange(Number(e.target.value))}
        error={!!error}
        helperText={error}
        required
        fullWidth
        InputProps={{
          startAdornment: <span className="mr-2">$</span>,
        }}
      />

      <div className="mt-6">
        <p className="font-medium mb-3">{t('step5_include_label')}</p>
        <FormGroup>
          {includeOptions.map((option) => (
            <FormControlLabel
              key={option}
              control={
                <Checkbox
                  checked={(budgetInclude || []).includes(option)}
                  onChange={() => handleIncludeToggle(option)}
                />
              }
              label={option}
            />
          ))}
        </FormGroup>
      </div>
    </div>
  );
};

export default Step5Budget;