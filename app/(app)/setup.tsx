import { useRouter } from 'expo-router';
import { SetupChoice } from '../../src/components/SetupChoice';

/** The question "Who are we finding games for?" as a screen, opened from Discover and from the profile (Story_055). */
export default function SetupScreen() {
  const router = useRouter();
  return <SetupChoice withSafeArea={false} onDone={() => (router.canGoBack() ? router.back() : router.replace('/'))} />;
}
