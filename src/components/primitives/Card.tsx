import { useMemo } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { useColors } from '../../hooks/useColors';
import type { Colors } from '../../theme';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
  flush?: boolean;
}

/** With flush the content runs to the edges of the card (no padding), for a picture that fills the top of the card (Story_040). */
export function Card({ children, onPress, accessibilityLabel, flush = false }: CardProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  if (onPress !== undefined) {
    return (
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={accessibilityLabel} style={[styles.base, flush && styles.flush]}>
        {children}
      </Pressable>
    );
  }

  return <View style={[styles.base, flush && styles.flush]}>{children}</View>;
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
  flush: {
    padding: 0,
    overflow: 'hidden',
  },
  });
}
