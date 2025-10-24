import React from 'react';
import { TextField, Autocomplete } from '@mui/material';
import { useTranslation } from '../../i18n/useTranslation';

interface Step1Props {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const Step1BrandModel: React.FC<Step1Props> = ({ value, onChange, error }) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">
        {t('step1_title')}
      </h2>

      <Autocomplete
        freeSolo
        options={t('car_brands') as string[]}
        value={value || ''}
        onChange={(_, newValue) => onChange(newValue || '')}
        onInputChange={(_, newValue) => onChange(newValue)}
        renderInput={(params) => (
          <TextField
            {...params}
            label={t('step1_label')}
            placeholder={t('step1_placeholder')}
            required
            error={!!error}
            helperText={error}
            fullWidth
          />
        )}
      />
    </div>
  );
};

export default Step1BrandModel;