import { useState } from 'react';
import { Stack as RouterStack } from 'expo-router';
import { useAuthStore } from '../../src/state/useAuthStore';
import { Card } from '../../src/components/primitives/Card';
import { InputField } from '../../src/components/primitives/InputField';
import { Screen } from '../../src/components/primitives/Screen';
import { Stack } from '../../src/components/primitives/Stack';
import { Text } from '../../src/components/primitives/Text';
import { StyledButton } from '../../src/components/StyledButton';
import { useColors } from '../../src/hooks/useColors';
import { useSettingsStore } from '../../src/state/useSettingsStore';
import type { ThemeMode } from '../../src/state/useSettingsStore';
import { Radio } from '../../src/components/primitives/Radio';

const themeOptions: { value: ThemeMode; label: string }[] = [
  { value: 'system', label: 'Same as my phone' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

function isThemeMode(value: string): value is ThemeMode {
  return themeOptions.some((option) => option.value === value);
}

export default function SettingsScreen() {
  const colors = useColors();
  const themeMode = useSettingsStore((state) => state.themeMode);
  const setThemeMode = useSettingsStore((state) => state.setThemeMode);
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

        <Card>
          <Stack gap="sm">
            <Text weight="bold">Appearance</Text>
            <Text size="sm" color={colors.muted}>Choose how the app looks.</Text>
            {themeOptions.map((option) => (
              <Radio
                key={option.value}
                label={option.label}
                value={option.value}
                selected={themeMode === option.value}
                onSelect={(value) => {
                  if (isThemeMode(value)) {
                    setThemeMode(value);
                  }
                }}
              />
            ))}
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
