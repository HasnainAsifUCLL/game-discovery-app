import { Pressable, StyleSheet, View } from 'react-native';
import { Stack as RouterStack, useRouter } from 'expo-router';
import { Card } from '../../src/components/primitives/Card';
import { Row } from '../../src/components/primitives/Row';
import { Screen } from '../../src/components/primitives/Screen';
import { Stack } from '../../src/components/primitives/Stack';
import { Text } from '../../src/components/primitives/Text';
import { RowLink } from '../../src/components/RowLink';
import { useAuthStore } from '../../src/state/useAuthStore';
import { useGameStore } from '../../src/state/useGameStore';
import { useSettingsStore } from '../../src/state/useSettingsStore';
import { useColors } from '../../src/hooks/useColors';
import { useTranslation } from '../../src/hooks/useTranslation';
import { getInitials, getProfileStats } from '../../src/utils/profileStats';
import { translateGenre } from '../../src/utils/gameText';

interface StatProps {
  value: string;
  label: string;
  testID: string;
}

function Stat({ value, label, testID }: StatProps) {
  const colors = useColors();
  return (
    <View style={styles.stat} testID={testID}>
      <Text size="lg" weight="bold" align="center">{value}</Text>
      <Text size="sm" color={colors.muted} align="center">{label}</Text>
    </View>
  );
}

/** The profile: name, statistics of the liked games, the last liked games, who the games are for and the way to Settings (Story_052, Story_055). */
export default function ProfileScreen() {
  const colors = useColors();
  const router = useRouter();
  const { t, language } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const likedGames = useGameStore((state) => state.likedGames);
  const audience = useSettingsStore((state) => state.audience);
  const childAge = useSettingsStore((state) => state.childAge);
  const stats = getProfileStats(likedGames);
  const recent = likedGames.slice(0, 2);
  const none = '–';

  return (
    <Screen padding="lg">
      <RouterStack.Screen options={{ title: t('tab.profile') }} />
      <Stack gap="lg">
        <Row gap="md">
          <View style={[styles.avatar, { backgroundColor: colors.purpleSoft }]} accessible={false}>
            <Text size="xl" weight="bold" color={colors.purple}>{getInitials(user?.name ?? '')}</Text>
          </View>
          <Stack flex={1}>
            <Text size="sm" weight="bold" color={colors.purple}>{t('profile.eyebrow')}</Text>
            <Text size="xl" weight="bold" isHeading>{user?.name ?? ''}</Text>
            <Text size="sm" color={colors.muted}>{user?.email ?? ''}</Text>
          </Stack>
        </Row>

        <Card>
          <Row justify="space-between" align="flex-start">
            <Stat value={String(stats.likedCount)} label={t('profile.liked')} testID="stat-liked" />
            <Stat
              value={stats.favouriteGenre === undefined ? none : translateGenre(stats.favouriteGenre, language)}
              label={t('profile.favouriteGenre')}
              testID="stat-genre"
            />
            <Stat
              value={stats.highestPegi === undefined ? none : `PEGI ${stats.highestPegi}`}
              label={t('profile.highestPegi')}
              testID="stat-pegi"
            />
          </Row>
        </Card>

        {recent.length > 0 && (
          <Stack gap="sm">
            <Text weight="bold" isHeading>{t('profile.recent')}</Text>
            {recent.map((game) => (
              <Pressable
                key={game.id}
                onPress={() => router.push(`/details/${game.id}`)}
                accessibilityRole="button"
                style={[styles.recent, { borderColor: colors.line }]}
                testID={`recent-${game.id}`}
              >
                <Stack flex={1}>
                  <Text weight="bold">{game.title}</Text>
                  <Text size="sm" color={colors.muted}>{game.genres.map((genre) => translateGenre(genre, language)).join(' · ')}</Text>
                </Stack>
                <Text weight="bold" color={colors.purple}>→</Text>
              </Pressable>
            ))}
          </Stack>
        )}

        <Stack gap="sm">
          <Text weight="bold" isHeading>{t('profile.discovery')}</Text>
          <RowLink
            title={audience === 'child' ? t('profile.forChild', { age: childAge }) : t('profile.forMe')}
            hint={t('profile.discoveryHint')}
            onPress={() => router.push('/setup')}
            testID="open-setup-button"
          />
          <RowLink
            title={t('tab.settings')}
            hint={t('profile.settingsHint')}
            onPress={() => router.push('/settings')}
            testID="open-settings-button"
          />
        </Stack>
      </Stack>
    </Screen>
  );
}

const styles = StyleSheet.create({
  avatar: { width: 72, height: 72, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  stat: { flex: 1, gap: 2, paddingVertical: 4 },
  recent: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: 1 },
});
