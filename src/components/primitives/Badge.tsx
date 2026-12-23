import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from './Text';
import { useColors } from '../../hooks/useColors';
import type { Colors } from '../../theme';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error';
  announce?: boolean;
}

export function Badge({ label, variant = 'default', announce = false }: BadgeProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return (
    <View style={[styles.base, styles[variant]]} accessibilityLiveRegion={announce ? 'polite' : 'none'}>
      <Text size="sm" weight="bold" color={colors.ink}>{label}</Text>
    </View>
  );
}

function createStyles(colors: Colors) {
  return StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  default: {
    backgroundColor: colors.purpleSoft,
  },
  success: {
    backgroundColor: colors.mint,
  },
  warning: {
    backgroundColor: colors.pegi,
  },
  error: {
    backgroundColor: colors.errorSoft,
  },
  });
}
