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
import { isValidEmail } from '../src/utils/validation';

export default function LoginScreen() {
  const colors = useColors();
  const { t, tError } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [passwordError, setPasswordError] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState('');
  const { login, isLoading, sessionExpired } = useAuthStore();

  /** Validates the form, then logs in. Shows field messages or a translated error, and opens Discover on success (Story_002, Story_006). */
  const handleLogin = async () => {
    const nextEmailError = isValidEmail(email.trim()) ? undefined : t('validation.email');
    const nextPasswordError = password === '' ? t('validation.passwordRequired') : undefined;
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setFormError('');
    if (nextEmailError !== undefined || nextPasswordError !== undefined) {
      return;
    }
    try {
      await login(email.trim(), password);
      router.replace('/');
    } catch (error) {
      setFormError(tError(error));
    }
  };

  return (
    <Screen padding="lg">
      <Stack gap="lg" justify="center" flex={1}>
        <Stack gap="sm">
          <Text size="xl" weight="bold">{t('login.title')}</Text>
          <Text color={colors.muted}>{t('login.subtitle')}</Text>
        </Stack>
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
        {sessionExpired && <Text color={colors.error} liveRegion="polite">{t('error.sessionExpired')}</Text>}
        {formError !== '' && <Text color={colors.error} liveRegion="polite">{formError}</Text>}
        <StyledButton label={t('login.button')} onPress={handleLogin} isLoading={isLoading} testID="login-button" />
        <StyledButton
          label={t('login.toRegister')}
          variant="secondary"
          onPress={() => router.push('/register')}
          testID="go-to-register-button"
        />
      </Stack>
    </Screen>
  );
}
