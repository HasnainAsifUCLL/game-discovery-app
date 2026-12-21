import { useState } from 'react';
import { Stack as RouterStack } from 'expo-router';
import { useAuthStore } from '../../src/state/useAuthStore';
import { Card } from '../../src/components/primitives/Card';
import { InputField } from '../../src/components/primitives/InputField';
import { Screen } from '../../src/components/primitives/Screen';
import { Stack } from '../../src/components/primitives/Stack';
import { Text } from '../../src/components/primitives/Text';
import { StyledButton } from '../../src/components/StyledButton';
import { colors } from '../../src/theme';

export default function SettingsScreen() {
  const user = useAuthStore((state) => state.user);
  const updateName = useAuthStore((state) => state.updateName);
  const logout = useAuthStore((state) => state.logout);
  const [name, setName] = useState(user?.name ?? '');
  const [nameError, setNameError] = useState<string | undefined>(undefined);
  const [message, setMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setMessage('');
    if (name.trim() === '') {
      setNameError('Enter your name.');
      return;
    }
    setNameError(undefined);
    setIsSaving(true);
    try {
      await updateName(name.trim());
      setMessage('Saved.');
    } catch (error) {
      setNameError(error instanceof Error ? error.message : 'Something went wrong.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Screen padding="lg">
      <RouterStack.Screen options={{ title: 'Settings' }} />
      <Stack gap="lg">
        <Stack>
          <Text size="sm" weight="bold" color={colors.purple}>
            YOUR PROFILE
          </Text>
          <Text size="xl" weight="bold">
            Settings
          </Text>
        </Stack>

        <Card>
          <Stack gap="md">
            <Stack>
              <Text size="sm" color={colors.muted}>Email</Text>
              <Text weight="medium">{user?.email ?? ''}</Text>
            </Stack>
            <InputField
              label="Name"
              value={name}
              onChangeText={setName}
              error={nameError}
              testID="settings-name-input"
            />
            {message !== '' && <Text color={colors.purple}>{message}</Text>}
            <StyledButton label="Save name" onPress={handleSave} isLoading={isSaving} testID="save-name-button" />
          </Stack>
        </Card>

        <StyledButton
          label="Log out"
          variant="secondary"
          onPress={() => void logout()}
          testID="logout-button"
        />
      </Stack>
    </Screen>
  );
}
