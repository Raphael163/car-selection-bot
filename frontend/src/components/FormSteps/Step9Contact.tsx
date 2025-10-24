import React, { useState } from 'react';
import { TextField, FormControlLabel, Checkbox, Alert } from '@mui/material';
import { useTranslation } from '../../i18n/useTranslation';

interface Step9Props {
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  onNameChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  errors?: Record<string, string>;
}

const Step9Contact: React.FC<Step9Props> = ({
  contactName, contactPhone, contactEmail,
  onNameChange, onPhoneChange, onEmailChange, errors
}) => {
  const { t } = useTranslation();
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">{t('step9_title')}</h2>
      <TextField
        label={t('step9_name_label')}
        placeholder={t('step9_name_placeholder')}
        value={contactName || ''}
        onChange={(e) => onNameChange(e.target.value)}
        error={!!errors?.contact_name}
        helperText={errors?.contact_name}
        required
        fullWidth
      />
      <TextField
        label={t('step9_phone_label')}
        placeholder={t('step9_phone_placeholder')}
        value={contactPhone || ''}
        onChange={(e) => onPhoneChange(e.target.value)}
        error={!!errors?.contact_phone}
        helperText={errors?.contact_phone}
        required
        fullWidth
      />
      <TextField
        label={t('step9_email_label')}
        placeholder={t('step9_email_placeholder')}
        type="email"
        value={contactEmail || ''}
        onChange={(e) => onEmailChange(e.target.value)}
        error={!!errors?.contact_email}
        helperText={errors?.contact_email}
        fullWidth
      />
      <FormControlLabel
        control={<Checkbox checked={agreed} onChange={(e) => setAgreed(e.target.checked)} required />}
        label={t('step9_agreement')}
      />
      {!agreed && <Alert severity="info">Please agree to the terms to proceed</Alert>}
    </div>
  );
};

export default Step9Contact;