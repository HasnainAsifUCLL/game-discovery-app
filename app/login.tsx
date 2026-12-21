import { useState } from 'react';
import { router } from 'expo-router';
import { useAuthStore } from '../src/state/useAuthStore';
import { InputField } from '../src/components/primitives/InputField';
import { Screen } from '../src/components/primitives/Screen';
import { Stack } from '../src/components/primitives/Stack';
import { Text } from '../src/components/primitives/Text';
import { StyledButton } from '../src/components/StyledButton';
import { useColors } from '../src/hooks/useColors';

export default function LoginScreen() {
  const colors = useColors();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [passwordError, setPasswordError] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState('');
  const { login, isLoading } = useAuthStore();

  const handleLogin = async () => {
    const nextEmailError = email.includes('@') ? undefined : 'Enter a valid email address.';
    const nextPasswordError = password === '' ? 'Enter your password.' : undefined;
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
      setFormError(error instanceof Error ? error.message : 'Something went wrong.');
    }
  };

  return (
    <Screen padding="lg">
      <Stack gap="lg" justify="center" flex={1}>
        <Stack gap="sm">
          <Text size="xl" weight="bold">Welcome back</Text>
          <Text color={colors.muted}>Log in to find your next favourite game.</Text>
        </Stack>
        <InputField
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          keyboardType="email-address"
          error={emailError}
          testID="email-input"
        />
        <InputField
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={passwordError}
          testID="password-input"
        />
        {formError !== '' && <Text color="red">{formError}</Text>}
        <StyledButton label="Log in" onPress={handleLogin} isLoading={isLoading} testID="login-button" />
        <StyledButton
          label="Create an account"
          variant="secondary"
          onPress={() => router.push('/register')}
          testID="go-to-register-button"
        />
      </Stack>
    </Screen>
  );
}
