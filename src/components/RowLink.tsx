import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from './primitives/Text';
import { useColors } from '../hooks/useColors';
import type { Colors } from '../theme';

interface RowLinkProps {
  title: string;
  hint?: string;
  onPress: () => void;
  testID?: string;
}

/** A row with a title, an optional hint and an arrow, that opens another screen. Used on the profile (Story_054). */
export function RowLink({ title, hint, onPress, testID }: RowLinkProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={styles.row} testID={testID}>
      <View style={styles.texts}>
        <Text weight="bold">{title}</Text>
        {hint !== undefined && (
          <Text size="sm" color={colors.muted}>
            {hint}
          </Text>
        )}
      </View>
      <Text weight="bold" color={colors.purple}>
        →
      </Text>
    </Pressable>
  );
}

function createStyles(colors: Colors) {
  return StyleSheet.create({
    row: {
      minHeight: 56,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      padding: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.line,
      backgroundColor: colors.surface,
    },
    texts: { flex: 1, gap: 2 },
  });
}
