import { useRef } from 'react';
import { Animated, PanResponder, useWindowDimensions } from 'react-native';

const SWIPE_DISTANCE = 100;

interface SwipeableCardProps {
  children: React.ReactNode;
  onSwipeLeft: () => void | Promise<void>;
  onSwipeRight: () => void | Promise<void>;
  disabled?: boolean;
}

/** Lets the user swipe the card: right calls onSwipeRight (Like), left calls onSwipeLeft (Skip). A vertical movement is left to the page, so scrolling still works (Story_038). */
export function SwipeableCard({ children, onSwipeLeft, onSwipeRight, disabled = false }: SwipeableCardProps) {
  const { width } = useWindowDimensions();
  const x = useRef(new Animated.Value(0)).current;
  const latest = useRef({ onSwipeLeft, onSwipeRight, disabled });
  latest.current = { onSwipeLeft, onSwipeRight, disabled };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_event, gesture) =>
        !latest.current.disabled && Math.abs(gesture.dx) > 10 && Math.abs(gesture.dx) > Math.abs(gesture.dy) * 1.5,
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (_event, gesture) => x.setValue(gesture.dx),
      onPanResponderRelease: (_event, gesture) => {
        if (Math.abs(gesture.dx) < SWIPE_DISTANCE) {
          Animated.spring(x, { toValue: 0, useNativeDriver: false }).start();
          return;
        }
        const toRight = gesture.dx > 0;
        Animated.timing(x, { toValue: toRight ? width : -width, duration: 150, useNativeDriver: false }).start(
          async () => {
            try {
              await (toRight ? latest.current.onSwipeRight() : latest.current.onSwipeLeft());
            } finally {
              x.setValue(0);
            }
          },
        );
      },
      onPanResponderTerminate: () => {
        Animated.spring(x, { toValue: 0, useNativeDriver: false }).start();
      },
    }),
  ).current;

  const rotate = x.interpolate({ inputRange: [-width, 0, width], outputRange: ['-12deg', '0deg', '12deg'] });

  return (
    <Animated.View style={{ transform: [{ translateX: x }, { rotate }] }} {...panResponder.panHandlers}>
      {children}
    </Animated.View>
  );
}
