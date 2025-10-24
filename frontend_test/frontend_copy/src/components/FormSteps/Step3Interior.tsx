import React from 'react';
import { TextField } from '@mui/material';
import { useTranslation } from '../../i18n/useTranslation';

interface Step3Props {
  value: string;
  onChange: (value: string) => void;
}

const Step3Interior: React.FC<Step3Props> = ({ value, onChange }) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">
        {t('step3_title')}
      </h2>

      <TextField
        label={t('step3_label')}
        placeholder={t('step3_placeholder')}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        fullWidth
      />
    </div>
  );
};

export default Step3Interior;