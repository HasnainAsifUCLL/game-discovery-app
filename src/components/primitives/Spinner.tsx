import { ActivityIndicator, StyleSheet } from 'react-native';
import { useTranslation } from '../../hooks/useTranslation';

interface SpinnerProps {
  size?: 'small' | 'large';
  color?: string;
}

export function Spinner({ size = 'small', color }: SpinnerProps) {
  const { t } = useTranslation();
  return <ActivityIndicator size={size} color={color} style={styles.base} accessibilityLabel={t('common.loading')} />;
}

const styles = StyleSheet.create({
  base: {},
});
