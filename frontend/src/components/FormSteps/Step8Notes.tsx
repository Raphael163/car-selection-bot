import React from 'react';
import { TextField } from '@mui/material';
import { useTranslation } from '../../i18n/useTranslation';

interface Step8Props {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const Step8Notes: React.FC<Step8Props> = ({ value, onChange, error }) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">
        {t('step8_title')}
      </h2>

      <TextField
        label={t('step8_label')}
        placeholder={t('step8_placeholder')}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        error={!!error}
        helperText={error || `${(value || '').length} / 500`}
        multiline
        rows={6}
        fullWidth
        inputProps={{ maxLength: 500 }}
      />
    </div>
  );
};

export default Step8Notes;