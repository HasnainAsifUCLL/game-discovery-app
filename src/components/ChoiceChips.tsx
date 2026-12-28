import { useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Row } from './primitives/Row';
import { Text } from './primitives/Text';
import { useColors } from '../hooks/useColors';
import type { Colors } from '../theme';

export interface Choice {
  value: string;
  label: string;
}

interface ChoiceChipsProps {
  choices: Choice[];
  selected: string[];
  onToggle: (value: string) => void;
  testIDPrefix: string;
}

/** Buttons of which each one is on or off. Used for the genre filter on Discover. The buttons wrap onto more rows, so all genres are in view at once (Story_044). */
export function ChoiceChips({ choices, selected, onToggle, testIDPrefix }: ChoiceChipsProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const chips = choices.map((choice) => {
    const isOn = selected.includes(choice.value);
    return (
      <Pressable
        key={choice.value}
        onPress={() => onToggle(choice.value)}
        accessibilityRole="button"
        aria-selected={isOn}
        style={[styles.chip, isOn && styles.chipOn]}
        testID={`${testIDPrefix}-${choice.value === '' ? 'all' : choice.value}`}
      >
        <Text size="sm" weight="bold" color={isOn ? colors.onPrimary : colors.ink}>
          {choice.label}
        </Text>
      </Pressable>
    );
  });

  return (
    <Row gap="sm" wrap>
      {chips}
    </Row>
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
    chipOn: { backgroundColor: colors.primary },
  });
}
