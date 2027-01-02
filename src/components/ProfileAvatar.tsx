import { useEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Text } from './primitives/Text';
import { useColors } from '../hooks/useColors';

interface ProfileAvatarProps {
  initials: string;
  photoUri: string | undefined;
}

/** The round picture on the profile: the photo of the user, or the initials when there is no photo or the photo cannot be shown (Story_057). */
export function ProfileAvatar({ initials, photoUri }: ProfileAvatarProps) {
  const colors = useColors();
  const [failedUri, setFailedUri] = useState<string | undefined>(undefined);

  useEffect(() => {
    setFailedUri(undefined);
  }, [photoUri]);

  const showPhoto = photoUri !== undefined && photoUri !== failedUri;
  return (
    <View
      style={[styles.avatar, { backgroundColor: colors.purpleSoft }]}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      testID="profile-avatar"
    >
      {showPhoto ? (
        <Image source={{ uri: photoUri }} style={styles.photo} resizeMode="cover" onError={() => setFailedUri(photoUri)} testID="profile-photo" />
      ) : (
        <Text size="xl" weight="bold" color={colors.purple}>{initials}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: { width: 72, height: 72, borderRadius: 999, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  photo: { width: 72, height: 72 },
});
