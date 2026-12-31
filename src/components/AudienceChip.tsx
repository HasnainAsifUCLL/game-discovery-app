import { useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Text } from './primitives/Text';
import { useColors } from '../hooks/useColors';
import type { Colors } from '../theme';

interface AudienceChipProps {
  label: string;
  onPress: () => void;
}

/** The small button at the top of Discover that shows who the games are for ("For myself" or "For my child") and opens the question again (Story_056). */
export function AudienceChip({ label, onPress }: AudienceChipProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={styles.chip} testID="audience-chip">
      <Text size="sm" weight="bold" color={colors.ink}>
        {`${label} ▾`}
      </Text>
    </Pressable>
  );
}

function createStyles(colors: Colors) {
  return StyleSheet.create({
    chip: {
      minHeight: 44,
      paddingHorizontal: 16,
      borderRadius: 999,
      justifyContent: 'center',
      backgroundColor: colors.purpleSoft,
    },
  });
}
