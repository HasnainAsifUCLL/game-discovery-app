import { useState } from 'react';
import { router } from 'expo-router';
import { useAuthStore } from '../src/state/useAuthStore';
import { InputField } from '../src/components/primitives/InputField';
import { Screen } from '../src/components/primitives/Screen';
import { Stack } from '../src/components/primitives/Stack';
import { Text } from '../src/components/primitives/Text';
import { StyledButton } from '../src/components/StyledButton';
import { useColors } from '../src/hooks/useColors';

export default function RegisterScreen() {
  const colors = useColors();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nameError, setNameError] = useState<string | undefined>(undefined);
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [passwordError, setPasswordError] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState('');
  const { register, isLoading } = useAuthStore();

  const handleRegister = async () => {
    const nextNameError = name.trim() === '' ? 'Enter your name.' : undefined;
    const nextEmailError = email.includes('@') ? undefined : 'Enter a valid email address.';
    const nextPasswordError = password.length < 6 ? 'Use at least 6 characters.' : undefined;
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
      setFormError(error instanceof Error ? error.message : 'Something went wrong.');
    }
  };

  return (
    <Screen padding="lg">
      <Stack gap="lg" justify="center" flex={1}>
        <Stack gap="sm">
          <Text size="xl" weight="bold">Create your account</Text>
          <Text color={colors.muted}>It only takes a minute.</Text>
        </Stack>
        <InputField
          label="Name"
          value={name}
          onChangeText={setName}
          placeholder="Your name"
          error={nameError}
          testID="name-input"
        />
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
        <StyledButton label="Create account" onPress={handleRegister} isLoading={isLoading} testID="register-button" />
        <StyledButton
          label="I already have an account"
          variant="secondary"
          onPress={() => router.replace('/login')}
          testID="go-to-login-button"
        />
      </Stack>
    </Screen>
  );
}
