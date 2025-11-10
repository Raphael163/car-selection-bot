import React from 'react';
import { TextField, FormGroup, FormControlLabel, Checkbox, Box, Chip, Slider } from '@mui/material';
import { useTranslation } from '../../i18n/useTranslation';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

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

  const handleSliderChange = (_event: Event, newValue: number | number[]) => {
    onChange(newValue as number);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header with icon */}
      <Box className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg mb-4 transform hover:scale-110 transition-transform duration-300">
          <AttachMoneyIcon sx={{ fontSize: 32, color: 'white' }} />
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
          {t('step5_title')}
        </h2>
        <p className="text-gray-500 text-sm">
          Set your budget range
        </p>
      </Box>

      {/* Budget display */}
      <Box className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 shadow-inner border border-green-100">
        <div className="text-center mb-6">
          <p className="text-sm text-gray-600 mb-2">Your Budget</p>
          <p className="text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            {formatCurrency(value)}
          </p>
        </div>

        {/* Slider */}
        <Box className="px-4 mb-4">
          <Slider
            value={value}
            onChange={handleSliderChange}
            min={10000}
            max={500000}
            step={5000}
            marks={[
              { value: 10000, label: '$10K' },
              { value: 100000, label: '$100K' },
              { value: 250000, label: '$250K' },
              { value: 500000, label: '$500K' },
            ]}
            sx={{
              color: '#10b981',
              height: 8,
              '& .MuiSlider-thumb': {
                height: 24,
                width: 24,
                backgroundColor: '#fff',
                border: '3px solid currentColor',
                '&:hover': {
                  boxShadow: '0 0 0 8px rgba(16, 185, 129, 0.16)',
                },
              },
              '& .MuiSlider-track': {
                height: 8,
                background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)',
              },
              '& .MuiSlider-rail': {
                height: 8,
                opacity: 0.3,
                backgroundColor: '#d1d5db',
              },
              '& .MuiSlider-mark': {
                backgroundColor: '#10b981',
                height: 12,
                width: 2,
              },
              '& .MuiSlider-markLabel': {
                fontSize: '0.75rem',
                color: '#6b7280',
              },
            }}
          />
        </Box>

        {/* Manual input */}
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
            startAdornment: <span className="mr-2 font-bold text-green-600">$</span>,
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'white',
              borderRadius: '12px',
              '&:hover fieldset': {
                borderColor: '#10b981',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#10b981',
                borderWidth: '2px',
              },
            },
          }}
        />
      </Box>

      {/* Budget includes */}
      <Box className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 shadow-inner border border-gray-100">
        <p className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <CheckCircleIcon sx={{ color: '#10b981' }} />
          {t('step5_include_label')}
        </p>
        <FormGroup className="space-y-2">
          {includeOptions.map((option) => (
            <FormControlLabel
              key={option}
              control={
                <Checkbox
                  checked={(budgetInclude || []).includes(option)}
                  onChange={() => handleIncludeToggle(option)}
                  sx={{
                    color: '#10b981',
                    '&.Mui-checked': {
                      color: '#10b981',
                    },
                  }}
                />
              }
              label={option}
              sx={{
                backgroundColor: (budgetInclude || []).includes(option) ? '#ecfdf5' : 'white',
                borderRadius: '8px',
                padding: '8px 12px',
                marginLeft: 0,
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: '#f0fdf4',
                  transform: 'translateX(4px)',
                },
              }}
            />
          ))}
        </FormGroup>
      </Box>

      {/* Summary */}
      {budgetInclude && budgetInclude.length > 0 && (
        <Box className="flex flex-wrap gap-2 justify-center animate-slideIn">
          {budgetInclude.map((item) => (
            <Chip
              key={item}
              label={item}
              size="small"
              sx={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                color: 'white',
                fontWeight: 600,
              }}
            />
          ))}
        </Box>
      )}
    </div>
  );
};

export default Step5Budget;