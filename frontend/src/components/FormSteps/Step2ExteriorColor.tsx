// src/components/FormSteps/Step2ExteriorColor.tsx
// ============================================================================
import React from 'react';
import { TextField, Box, Chip, Button, ButtonGroup } from '@mui/material';
import { useTranslation } from '../../i18n/useTranslation';
import PaletteIcon from '@mui/icons-material/Palette';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

interface Step2Props {
  value: string;
  onChange: (value: string) => void;
}

const popularColors = [
  { name: 'Black', color: '#000000', gradient: 'from-gray-900 to-black' },
  { name: 'White', color: '#FFFFFF', gradient: 'from-gray-100 to-white', border: true },
  { name: 'Silver', color: '#C0C0C0', gradient: 'from-gray-300 to-gray-400' },
  { name: 'Gray', color: '#808080', gradient: 'from-gray-500 to-gray-600' },
  { name: 'Red', color: '#DC2626', gradient: 'from-red-500 to-red-700' },
  { name: 'Blue', color: '#2563EB', gradient: 'from-blue-500 to-blue-700' },
  { name: 'Green', color: '#059669', gradient: 'from-green-500 to-green-700' },
  { name: 'Yellow', color: '#EAB308', gradient: 'from-yellow-400 to-yellow-600' },
];

const Step2ExteriorColor: React.FC<Step2Props> = ({ value, onChange }) => {
  const { t } = useTranslation();

  const handleColorSelect = (colorName: string) => {
    onChange(colorName);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header with icon */}
      <Box className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 shadow-lg mb-4 transform hover:scale-110 transition-transform duration-300">
          <PaletteIcon sx={{ fontSize: 32, color: 'white' }} />
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
          {t('step2_title')}
        </h2>
        <p className="text-gray-500 text-sm">
          Select your preferred exterior color
        </p>
      </Box>

      {/* Popular color palette */}
      <Box className="bg-gradient-to-br from-gray-50 to-purple-50 rounded-xl p-6 shadow-inner border border-gray-100">
        <p className="text-sm font-semibold text-gray-600 mb-4">Popular Colors</p>
        <div className="grid grid-cols-4 gap-3">
          {popularColors.map((color) => (
            <button
              key={color.name}
              onClick={() => handleColorSelect(color.name)}
              className={`
                relative flex flex-col items-center gap-2 p-3 rounded-xl
                transition-all duration-300 transform hover:scale-105
                ${value === color.name
                  ? 'ring-4 ring-purple-500 shadow-lg bg-purple-50'
                  : 'hover:shadow-md bg-white'
                }
              `}
            >
              <div
                className={`
                  w-12 h-12 rounded-full shadow-md bg-gradient-to-br ${color.gradient}
                  ${color.border ? 'border-2 border-gray-300' : ''}
                  flex items-center justify-center
                `}
              >
                {value === color.name && (
                  <CheckCircleIcon
                    sx={{
                      color: color.name === 'White' || color.name === 'Yellow' ? '#7c3aed' : 'white',
                      fontSize: 28,
                    }}
                  />
                )}
              </div>
              <span className={`text-xs font-medium ${value === color.name ? 'text-purple-600' : 'text-gray-600'}`}>
                {color.name}
              </span>
            </button>
          ))}
        </div>
      </Box>

      {/* Custom color input */}
      <Box className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 shadow-inner border border-gray-100">
        <p className="text-sm font-semibold text-gray-600 mb-4">Or Enter Custom Color</p>
        <TextField
          label={t('step2_label')}
          placeholder={t('step2_placeholder')}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          fullWidth
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'white',
              borderRadius: '12px',
              '&:hover fieldset': {
                borderColor: '#a855f7',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#a855f7',
                borderWidth: '2px',
              },
            },
          }}
        />
      </Box>

      {/* Selected value indicator */}
      {value && (
        <Box className="flex justify-center animate-slideIn">
          <Chip
            icon={<PaletteIcon />}
            label={`Selected: ${value}`}
            className="shadow-md"
            sx={{
              background: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
              color: 'white',
              fontWeight: 600,
              fontSize: '14px',
            }}
          />
        </Box>
      )}
    </div>
  );
};

export default Step2ExteriorColor;