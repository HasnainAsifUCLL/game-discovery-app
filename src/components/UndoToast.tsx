import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from './primitives/Text';
import { StyledButton } from './StyledButton';
import { useColors } from '../hooks/useColors';
import type { Colors } from '../theme';

interface UndoToastProps {
  message: string;
  undoLabel: string;
  onUndo: () => void;
}

/** A message with an undo button that floats over the top of the screen, so the content under it does not move (Story_050). */
export function UndoToast({ message, undoLabel, onUndo }: UndoToastProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return (
    <View style={styles.toast} accessibilityLiveRegion="polite" testID="undo-toast">
      <View style={styles.message}>
        <Text size="sm" weight="bold" color={colors.ink}>
          {message}
        </Text>
      </View>
      <StyledButton label={undoLabel} variant="secondary" onPress={onUndo} testID="undo-button" />
    </View>
  );
}

function createStyles(colors: Colors) {
  return StyleSheet.create({
    toast: {
      position: 'absolute',
      top: 8,
      left: 16,
      right: 16,
      zIndex: 10,
      elevation: 6,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      padding: 8,
      borderRadius: 16,
      backgroundColor: colors.mint,
      borderWidth: 1,
      borderColor: colors.purple,
    },
    message: { flex: 1 },
  });
}
