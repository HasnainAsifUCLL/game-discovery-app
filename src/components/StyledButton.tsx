import { useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Spinner } from './primitives/Spinner';
import { Text } from './primitives/Text';
import { useColors } from '../hooks/useColors';
import type { Colors } from '../theme';

interface StyledButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  isLoading?: boolean;
  testID?: string;
}

export function StyledButton({
  label,
  onPress,
  variant = 'primary',
  isLoading = false,
  testID,
}: StyledButtonProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <Pressable
      onPress={onPress}
      disabled={isLoading}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        isLoading && styles.disabled,
        pressed && styles.pressed,
      ]}
      testID={testID}
    >
      {isLoading ? <Spinner size="small" /> : <Text weight="bold" color={variant === 'primary' ? colors.onPrimary : colors.ink}>{label}</Text>}
    </Pressable>
  );
}

function createStyles(colors: Colors) {
  return StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: 16,
    paddingHorizontal: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line },
  disabled: { opacity: 0.6 },
  pressed: { opacity: 0.85 },
  });
}
