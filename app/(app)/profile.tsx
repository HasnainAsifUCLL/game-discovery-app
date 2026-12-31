import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Stack as RouterStack, useRouter } from 'expo-router';
import { Card } from '../../src/components/primitives/Card';
import { Row } from '../../src/components/primitives/Row';
import { Screen } from '../../src/components/primitives/Screen';
import { Stack } from '../../src/components/primitives/Stack';
import { Text } from '../../src/components/primitives/Text';
import { ProfileAvatar } from '../../src/components/ProfileAvatar';
import { RowLink } from '../../src/components/RowLink';
import { StyledButton } from '../../src/components/StyledButton';
import { useAuthStore } from '../../src/state/useAuthStore';
import { useGameStore } from '../../src/state/useGameStore';
import { usePhotoStore } from '../../src/state/usePhotoStore';
import { useSettingsStore } from '../../src/state/useSettingsStore';
import { pickPhoto } from '../../src/services/photoService';
import type { PhotoSource } from '../../src/services/photoService';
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
  const photoUri = usePhotoStore((state) => (user === undefined ? undefined : state.photos[user.id]));
  const setPhoto = usePhotoStore((state) => state.setPhoto);
  const removePhoto = usePhotoStore((state) => state.removePhoto);
  const [photoOptionsOpen, setPhotoOptionsOpen] = useState(false);
  const [photoMessage, setPhotoMessage] = useState('');
  const stats = getProfileStats(likedGames);
  const recent = likedGames.slice(0, 2);
  const none = '–';

  /** Takes or picks a photo and saves it as the profile picture of this user. A refused permission or a failure shows a message (Story_058). */
  async function changePhoto(source: PhotoSource) {
    setPhotoMessage('');
    if (user === undefined) {
      return;
    }
    try {
      const result = await pickPhoto(source);
      if (result.status === 'ok') {
        setPhoto(user.id, result.uri);
        setPhotoOptionsOpen(false);
      } else if (result.status === 'denied') {
        setPhotoMessage(t('profile.photoDenied'));
      }
    } catch (error) {
      setPhotoMessage(`${t('profile.photoFailed')} ${String(error)}`);
    }
  }

  /** Removes the photo, so the initials show again (Story_059). */
  function deletePhoto() {
    if (user !== undefined) {
      removePhoto(user.id);
    }
    setPhotoOptionsOpen(false);
  }

  return (
    <Screen padding="lg">
      <RouterStack.Screen options={{ title: t('tab.profile') }} />
      <Stack gap="lg">
        <Row gap="md">
          <ProfileAvatar initials={getInitials(user?.name ?? '')} photoUri={photoUri} />
          <Stack flex={1}>
            <Text size="sm" weight="bold" color={colors.purple}>{t('profile.eyebrow')}</Text>
            <Text size="xl" weight="bold" isHeading>{user?.name ?? ''}</Text>
            <Text size="sm" color={colors.muted}>{user?.email ?? ''}</Text>
          </Stack>
        </Row>

        <Stack gap="sm">
          <StyledButton
            label={t('profile.changePhoto')}
            variant="secondary"
            onPress={() => setPhotoOptionsOpen(!photoOptionsOpen)}
            testID="change-photo-button"
          />
          {photoOptionsOpen && (
            <Stack gap="sm">
              <StyledButton label={t('profile.takePhoto')} onPress={() => changePhoto('camera')} testID="photo-camera-button" />
              <StyledButton label={t('profile.choosePhoto')} onPress={() => changePhoto('gallery')} testID="photo-gallery-button" />
              {photoUri !== undefined && (
                <StyledButton label={t('profile.removePhoto')} variant="secondary" onPress={deletePhoto} testID="photo-remove-button" />
              )}
            </Stack>
          )}
          {photoMessage !== '' && (
            <Text color={colors.error} liveRegion="polite">{photoMessage}</Text>
          )}
        </Stack>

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
  stat: { flex: 1, gap: 2, paddingVertical: 4 },
  recent: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: 1 },
});
