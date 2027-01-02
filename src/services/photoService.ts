import * as ImagePicker from 'expo-image-picker';

export type PhotoSource = 'camera' | 'gallery';
export type PhotoResult = { status: 'ok'; uri: string } | { status: 'cancelled' } | { status: 'denied' };

const options: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [1, 1],
  quality: 0.5,
};

/** Takes a photo with the camera or picks one from the gallery, as a square picture for the profile. The camera needs the permission of the user; when it is refused the result is "denied" (Story_057). */
export async function pickPhoto(source: PhotoSource): Promise<PhotoResult> {
  if (source === 'camera') {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      return { status: 'denied' };
    }
  }
  const result = source === 'camera' ? await ImagePicker.launchCameraAsync(options) : await ImagePicker.launchImageLibraryAsync(options);
  const asset = result.assets?.[0];
  if (result.canceled || asset === undefined) {
    return { status: 'cancelled' };
  }
  return { status: 'ok', uri: asset.uri };
}
