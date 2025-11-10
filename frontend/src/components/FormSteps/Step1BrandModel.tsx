import React from 'react';
import { TextField, Autocomplete, Box, Chip } from '@mui/material';
import { useTranslation } from '../../i18n/useTranslation';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';

interface Step1Props {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const Step1BrandModel: React.FC<Step1Props> = ({ value, onChange, error }) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header with icon */}
      <Box className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg mb-4 transform hover:scale-110 transition-transform duration-300">
          <DirectionsCarIcon sx={{ fontSize: 32, color: 'white' }} />
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
          {t('step1_title')}
        </h2>
        <p className="text-gray-500 text-sm">
          Choose your dream car brand and model
        </p>
      </Box>

      {/* Main input with enhanced styling */}
      <Box className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 shadow-inner border border-gray-100">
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
              sx={{
                '& .MuiOutlinedInput-root': {
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  '&:hover fieldset': {
                    borderColor: '#667eea',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#667eea',
                    borderWidth: '2px',
                  },
                },
              }}
            />
          )}
          renderOption={(props, option) => (
            <li {...props} className="hover:bg-blue-50 transition-colors duration-200">
              <Box className="flex items-center gap-2 py-2">
                <DirectionsCarIcon sx={{ color: '#667eea', fontSize: 20 }} />
                <span className="font-medium text-gray-700">{option}</span>
              </Box>
            </li>
          )}
        />
      </Box>

      {/* Value indicator */}
      {value && (
        <Box className="flex justify-center animate-slideIn">
          <Chip
            label={`Selected: ${value}`}
            color="primary"
            className="shadow-md"
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              fontWeight: 600,
              fontSize: '14px',
            }}
          />
        </Box>
      )}
    </div>
  );
};

export default Step1BrandModel;