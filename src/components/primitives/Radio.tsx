import { useMemo } from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { useColors } from '../../hooks/useColors';
import type { Colors } from '../../theme';
import { Text } from './Text';

interface RadioProps {
  label: string;
  value: string;
  selected: boolean;
  onSelect: (value: string) => void;
  testID?: string;
}

export function Radio({ label, value, selected, onSelect, testID }: RadioProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <Pressable
      onPress={() => onSelect(value)}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      aria-checked={selected}
      style={styles.container}
      testID={testID}
    >
      <View style={[styles.circle, selected && styles.circleSelected]}>
        {selected && <View style={styles.dot} />}
      </View>
      <Text size="md">{label}</Text>
    </Pressable>
  );
}

function createStyles(colors: Colors) {
  return StyleSheet.create({
    container: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44 },
    circle: {
      width: 22,
      height: 22,
      borderRadius: 999,
      borderWidth: 2,
      borderColor: colors.line,
      alignItems: 'center',
      justifyContent: 'center',
    },
    circleSelected: { borderColor: colors.purple },
    dot: { width: 10, height: 10, borderRadius: 999, backgroundColor: colors.purple },
  });
}
