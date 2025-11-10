import React, { useState, useEffect } from 'react';
import { Container, Box, Alert, CircularProgress } from '@mui/material';
import ProgressBar from './components/ProgressBar';
import NavigationButtons from './components/NavigationButtons';

// Form Steps
import Step1BrandModel from './components/FormSteps/Step1BrandModel';
import Step2ExteriorColor from './components/FormSteps/Step2ExteriorColor';
import Step3Interior from './components/FormSteps/Step3Interior';
import Step4Options from './components/FormSteps/Step4Options';
import Step5Budget from './components/FormSteps/Step5Budget';
import Step6YearRange from './components/FormSteps/Step6YearRange';
import Step7Priority from './components/FormSteps/Step7Priority';
import Step8Notes from './components/FormSteps/Step8Notes';
import Step9Contact from './components/FormSteps/Step9Contact';

// Utils
import telegram from './utils/telegram';
import { formSchema } from './utils/validation';
import { submitLead } from './utils/api';
import { useTranslation } from './i18n/useTranslation';
import type { FormData } from './types';

const TOTAL_STEPS = 9;

function App() {
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormData>({
    brand_model: '',
    exterior_color: '',
    interior: '',
    options: [],
    budget_value: 45000,
    budget_include: [],
    year_min: 2020,
    year_max: 2024,
    priority: [],
    notes: '',
    contact_name: '',
    contact_phone: '',
    contact_email: '',
    tg_user_id: 0,
    tg_username: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

//   useEffect(() => {
//     const userData = telegram.getUserData();
//
//     setFormData(prev => ({
//       ...prev,
//       tg_user_id: userData.id,
//       tg_username: userData.username,
//       contact_name: userData.first_name
//         ? `${userData.first_name} ${userData.last_name || ''}`.trim()
//         : '',
//     }));
//
//     telegram.showBackButton(() => {
//       if (currentStep > 1) {
//         handleBack();
//       }
//     });
//
//     return () => {
//       telegram.hideBackButton();
//       telegram.hideMainButton();
//     };
//   }, []);

useEffect(() => {
  const userData = telegram.getUserData();
  console.log('👤 Telegram user data:', userData);

  setFormData(prev => ({
    ...prev,
    tg_user_id: userData.id || 12345, // ⬅️ гарантированно число
    tg_username: userData.username || 'unknown_user',
    contact_name: userData.first_name
      ? `${userData.first_name} ${userData.last_name || ''}`.trim()
      : 'Unknown User', // ⬅️ fallback значение
    contact_phone: '+1234567890', // ⬅️ временное значение для теста
  }));

  telegram.showBackButton(() => {
    if (currentStep > 1) {
      handleBack();
    }
  });

  return () => {
    telegram.hideBackButton();
    telegram.hideMainButton();
  };
}, []);

  useEffect(() => {
    if (currentStep === 1) {
      telegram.hideBackButton();
    } else {
      telegram.showBackButton(() => handleBack());
    }
  }, [currentStep]);

  const validateCurrentStep = (): boolean => {
    try {
      const stepFields = getStepFields(currentStep);
      const stepData: any = {};

      stepFields.forEach(field => {
        stepData[field] = formData[field as keyof FormData];
      });

      const dataToValidate = {
        ...stepData,
        tg_user_id: formData.tg_user_id,
      };

      const stepSchema = formSchema.pick(
        Object.fromEntries(stepFields.map(field => [field, true]))
      );

      stepSchema.parse(dataToValidate);
      setErrors({});
      return true;
    } catch (error: any) {
      const newErrors: Record<string, string> = {};
      error.errors?.forEach((err: any) => {
        newErrors[err.path[0]] = err.message;
      });
      setErrors(newErrors);
      return false;
    }
  };

  const getStepFields = (step: number): string[] => {
    const fieldsMap: Record<number, string[]> = {
      1: ['brand_model'],
      2: ['exterior_color'],
      3: ['interior'],
      4: ['options'],
      5: ['budget_value', 'budget_include'],
      6: ['year_min', 'year_max'],
      7: ['priority'],
      8: ['notes'],
      9: ['contact_name', 'contact_phone', 'contact_email'],
    };
    return fieldsMap[step] || [];
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      setCurrentStep(prev => Math.min(prev + 1, TOTAL_STEPS));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      telegram.showAlert(t('validation_error'));
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (!validateCurrentStep()) {
      telegram.showAlert(t('validation_error'));
      return;
    }

    try {
      formSchema.parse(formData);
    } catch (error) {
      telegram.showAlert(t('validation_error'));
      return;
    }

    setIsSubmitting(true);
    telegram.showProgress();

    try {
      const result = await submitLead(formData);

      if (result.success) {
        setSubmitSuccess(true);
        telegram.hideProgress();
        telegram.showAlert(
          `${t('success_title')}\n${t('success_message')}\n\nLead ID: ${result.data?.lead_id}`,
          () => {
            telegram.close();
          }
        );
      } else {
        setSubmitError(result.error);
        telegram.hideProgress();
        telegram.showAlert(`${t('error_title')}\n${t('error_message')}`);
      }
    } catch (error: any) {
      console.error('Submit error:', error);
      setSubmitError(error.message);
      telegram.hideProgress();
      telegram.showAlert(`${t('error_title')}\n${t('error_message')}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1BrandModel
            value={formData.brand_model}
            onChange={(val) => updateFormData('brand_model', val)}
            error={errors.brand_model}
          />
        );

      case 2:
        return (
          <Step2ExteriorColor
            value={formData.exterior_color}
            onChange={(val) => updateFormData('exterior_color', val)}
          />
        );

      case 3:
        return (
          <Step3Interior
            value={formData.interior}
            onChange={(val) => updateFormData('interior', val)}
          />
        );

      case 4:
        return (
          <Step4Options
            value={formData.options}
            onChange={(val) => updateFormData('options', val)}
            error={errors.options}
          />
        );

      case 5:
        return (
          <Step5Budget
            value={formData.budget_value}
            budgetInclude={formData.budget_include}
            onChange={(val) => updateFormData('budget_value', val)}
            onBudgetIncludeChange={(val) => updateFormData('budget_include', val)}
            error={errors.budget_value}
          />
        );

      case 6:
        return (
          <Step6YearRange
            yearMin={formData.year_min}
            yearMax={formData.year_max}
            onYearMinChange={(val) => updateFormData('year_min', val)}
            onYearMaxChange={(val) => updateFormData('year_max', val)}
            error={errors.year_max}
          />
        );

      case 7:
        return (
          <Step7Priority
            value={formData.priority}
            onChange={(val) => updateFormData('priority', val)}
            error={errors.priority}
          />
        );

      case 8:
        return (
          <Step8Notes
            value={formData.notes}
            onChange={(val) => updateFormData('notes', val)}
            error={errors.notes}
          />
        );

      case 9:
        return (
          <Step9Contact
            contactName={formData.contact_name}
            contactPhone={formData.contact_phone}
            contactEmail={formData.contact_email}
            onNameChange={(val) => updateFormData('contact_name', val)}
            onPhoneChange={(val) => updateFormData('contact_phone', val)}
            onEmailChange={(val) => updateFormData('contact_email', val)}
            errors={errors}
          />
        );

      default:
        return null;
    }
  };

  if (submitSuccess) {
    return (
      <Container maxWidth="sm" className="py-8">
        <Alert severity="success" className="mb-4">
          <strong>{t('success_title')}</strong>
          <p>{t('success_message')}</p>
        </Alert>
      </Container>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <Container maxWidth="sm" className="py-8 relative z-10">
        <ProgressBar
          currentStep={currentStep}
          totalSteps={TOTAL_STEPS}
        />

        <Box
          className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-500 border border-gray-100 animate-fadeIn"
          sx={{
            background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
            backdropFilter: 'blur(10px)',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: 'linear-gradient(90deg, #667eea 0%, #764ba2 50%, #667eea 100%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 3s linear infinite',
            },
          }}
        >
          {renderStep()}

          {isSubmitting && (
            <div className="flex flex-col justify-center items-center mt-8 gap-4 animate-fadeIn">
              <CircularProgress
                size={60}
                thickness={4}
                sx={{
                  color: '#667eea',
                }}
              />
              <p className="text-gray-600 text-sm font-medium animate-pulse">
                Submitting your request...
              </p>
            </div>
          )}

          {!isSubmitting && (
            <NavigationButtons
              currentStep={currentStep}
              totalSteps={TOTAL_STEPS}
              onNext={handleNext}
              onBack={handleBack}
              onSubmit={handleSubmit}
              isValid={!Object.keys(errors).length}
            />
          )}
        </Box>

        {/* Floating help button */}
        <div className="fixed bottom-24 right-6 z-50">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full shadow-lg flex items-center justify-center text-white text-xl font-bold cursor-pointer hover:scale-110 transition-transform duration-300 animate-bounce" style={{ animationDuration: '3s' }}>
            ?
          </div>
        </div>
      </Container>
    </div>
  );
}

export default App;
