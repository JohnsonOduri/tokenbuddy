import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

const SPLASH_BACKGROUND = '#E4E6CF';
const VIDEO_FALLBACK_DELAY_MS = 5000;

export default function SplashScreen() {
  const router = useRouter();
  const { height, width } = useWindowDimensions();
  const videoSize = Math.min(width * 0.88, height * 0.62, 420);
  const player = useVideoPlayer(
    require('../../assets/mockdata/videos/TokenBuddySplash.mp4'),
    (videoPlayer) => {
      videoPlayer.loop = false;
      videoPlayer.muted = true;
    },
  );

  useEffect(() => {
    let hasNavigated = false;
    const showApp = () => {
      if (hasNavigated) {
        return;
      }

      hasNavigated = true;
      router.replace('/(tabs)');
    };

    const endSubscription = player.addListener('playToEnd', showApp);
    const statusSubscription = player.addListener(
      'statusChange',
      ({ status }) => {
        if (status === 'error') {
          showApp();
        } else if (status === 'readyToPlay') {
          player.play();
        }
      },
    );
    if (player.status === 'readyToPlay') {
      player.play();
    }
    const fallbackTimer = setTimeout(showApp, VIDEO_FALLBACK_DELAY_MS);

    return () => {
      endSubscription.remove();
      statusSubscription.remove();
      clearTimeout(fallbackTimer);
    };
  }, [player, router]);

  return (
    <View style={styles.screen}>
      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel="TokenBuddy splash animation"
        style={[
          styles.videoFrame,
          { height: videoSize, width: videoSize },
        ]}
      >
        <VideoView
          contentFit="contain"
          nativeControls={false}
          player={player}
          playsInline
          style={StyleSheet.absoluteFill}
          surfaceType="textureView"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    alignItems: 'center',
    backgroundColor: SPLASH_BACKGROUND,
    flex: 1,
    justifyContent: 'center',
  },
  videoFrame: {
    backgroundColor: SPLASH_BACKGROUND,
    borderRadius: 40,
    overflow: 'hidden',
  },
});
