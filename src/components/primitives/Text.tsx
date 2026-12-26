import { Text as RNText, StyleSheet } from 'react-native';
import { useColors } from '../../hooks/useColors';

interface TextProps {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  weight?: 'normal' | 'medium' | 'bold';
  color?: string;
  align?: 'left' | 'center' | 'right';
  numberOfLines?: number;
  liveRegion?: 'polite' | 'assertive';
}

export function Text({
  children,
  size = 'md',
  weight = 'normal',
  color,
  align = 'left',
  numberOfLines,
  liveRegion,
}: TextProps) {
  const colors = useColors();
  return (
    <RNText
      style={[
        styles.base,
        { color: colors.ink },
        styles[size],
        styles[weight],
        { textAlign: align },
        color !== undefined && { color },
      ]}
      numberOfLines={numberOfLines}
      accessibilityLiveRegion={liveRegion}
    >
      {children}
    </RNText>
  );
}

const styles = StyleSheet.create({
  base: {},
  sm: { fontSize: 12, lineHeight: 16 },
  md: { fontSize: 14, lineHeight: 20 },
  lg: { fontSize: 16, lineHeight: 24 },
  xl: { fontSize: 20, lineHeight: 28 },
  normal: { fontWeight: '400' },
  medium: { fontWeight: '500' },
  bold: { fontWeight: '700' },
});
