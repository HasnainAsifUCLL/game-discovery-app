import { useState } from 'react';
import { router } from 'expo-router';
import { useAuthStore } from '../src/state/useAuthStore';
import { InputField } from '../src/components/primitives/InputField';
import { Screen } from '../src/components/primitives/Screen';
import { Stack } from '../src/components/primitives/Stack';
import { Text } from '../src/components/primitives/Text';
import { StyledButton } from '../src/components/StyledButton';
import { useColors } from '../src/hooks/useColors';
import { useTranslation } from '../src/hooks/useTranslation';
import { isNameTooLong, isValidEmail } from '../src/utils/validation';

export default function RegisterScreen() {
  const colors = useColors();
  const { t, tError } = useTranslation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nameError, setNameError] = useState<string | undefined>(undefined);
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [passwordError, setPasswordError] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState('');
  const { register, isLoading } = useAuthStore();

  /** Validates the form, then creates the account. Shows field messages or a translated error, and opens Discover on success (Story_001, Story_006, Story_011). */
  const handleRegister = async () => {
    let nextNameError: string | undefined = undefined;
    if (name.trim() === '') {
      nextNameError = t('validation.name');
    } else if (isNameTooLong(name.trim())) {
      nextNameError = t('validation.nameTooLong');
    }
    const nextEmailError = isValidEmail(email.trim()) ? undefined : t('validation.email');
    const nextPasswordError = password.length < 6 ? t('validation.passwordShort') : undefined;
    setNameError(nextNameError);
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setFormError('');
    if (nextNameError !== undefined || nextEmailError !== undefined || nextPasswordError !== undefined) {
      return;
    }
    try {
      await register(name.trim(), email.trim(), password);
      router.replace('/');
    } catch (error) {
      setFormError(tError(error));
    }
  };

  return (
    <Screen padding="lg">
      <Stack gap="lg" justify="center" flex={1}>
        <Stack gap="sm">
          <Text size="xl" weight="bold">{t('register.title')}</Text>
          <Text color={colors.muted}>{t('register.subtitle')}</Text>
        </Stack>
        <InputField
          label={t('field.name')}
          value={name}
          onChangeText={setName}
          placeholder={t('field.namePlaceholder')}
          error={nameError}
          testID="name-input"
        />
        <InputField
          label={t('field.email')}
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          keyboardType="email-address"
          error={emailError}
          testID="email-input"
        />
        <InputField
          label={t('field.password')}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={passwordError}
          testID="password-input"
        />
        {formError !== '' && <Text color={colors.error} liveRegion="polite">{formError}</Text>}
        <StyledButton label={t('register.button')} onPress={handleRegister} isLoading={isLoading} testID="register-button" />
        <StyledButton
          label={t('register.toLogin')}
          variant="secondary"
          onPress={() => router.replace('/login')}
          testID="go-to-login-button"
        />
      </Stack>
    </Screen>
  );
}
