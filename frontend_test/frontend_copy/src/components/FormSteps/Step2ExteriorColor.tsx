// src/components/FormSteps/Step2ExteriorColor.tsx
// ============================================================================
import React from 'react';
import { TextField } from '@mui/material';
import { useTranslation } from '../../i18n/useTranslation';

interface Step2Props {
  value: string;
  onChange: (value: string) => void;
}

const Step2ExteriorColor: React.FC<Step2Props> = ({ value, onChange }) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">
        {t('step2_title')}
      </h2>

      <TextField
        label={t('step2_label')}
        placeholder={t('step2_placeholder')}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        fullWidth
      />
    </div>
  );
};

export default Step2ExteriorColor;