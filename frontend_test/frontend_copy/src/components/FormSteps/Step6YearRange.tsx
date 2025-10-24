import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { useTranslation } from '../../i18n/useTranslation';

interface Step6Props {
  yearMin: number;
  yearMax: number;
  onYearMinChange: (value: number) => void;
  onYearMaxChange: (value: number) => void;
  error?: string;
}

const Step6YearRange: React.FC<Step6Props> = ({
  yearMin,
  yearMax,
  onYearMinChange,
  onYearMaxChange,
  error
}) => {
  const { t } = useTranslation();
  const years = Array.from({ length: 10 }, (_, i) => 2024 - i);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">
        {t('step6_title')}
      </h2>

      <FormControl fullWidth>
        <InputLabel>{t('step6_from')}</InputLabel>
        <Select
          value={yearMin || 2020}
          onChange={(e) => onYearMinChange(Number(e.target.value))}
          label={t('step6_from')}
        >
          {years.map(year => (
            <MenuItem key={year} value={year}>{year}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl fullWidth error={!!error}>
        <InputLabel>{t('step6_to')}</InputLabel>
        <Select
          value={yearMax || 2024}
          onChange={(e) => onYearMaxChange(Number(e.target.value))}
          label={t('step6_to')}
        >
          {years.map(year => (
            <MenuItem key={year} value={year}>{year}</MenuItem>
          ))}
        </Select>
      </FormControl>

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Step6YearRange;