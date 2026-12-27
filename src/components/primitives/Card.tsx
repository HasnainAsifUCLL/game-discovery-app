import { useMemo } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { useColors } from '../../hooks/useColors';
import type { Colors } from '../../theme';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
}

export function Card({ children, onPress, accessibilityLabel }: CardProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  if (onPress !== undefined) {
    return (
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={accessibilityLabel} style={styles.base}>
        {children}
      </Pressable>
    );
  }

  return <View style={styles.base}>{children}</View>;
}

function createStyles(colors: Colors) {
  return StyleSheet.create({
  base: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 20,
  },
  });
}
