import { Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from './primitives/Text';
import { useColors } from '../hooks/useColors';
import { useTranslation } from '../hooks/useTranslation';

/** Back button for the detail screen. Goes to the previous screen, or to Discover when there is none (Story_040). */
export function BackButton() {
  const colors = useColors();
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <Pressable
      onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      accessibilityRole="button"
      accessibilityLabel={t('details.back')}
      style={{ minWidth: 44, minHeight: 44, justifyContent: 'center', paddingHorizontal: 16 }}
      testID="back-button"
    >
      <Text weight="bold" color={colors.purple}>{`← ${t('details.back')}`}</Text>
    </Pressable>
  );
}
