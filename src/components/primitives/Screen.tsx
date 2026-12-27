import { useEffect, useMemo, useRef } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { useColors } from '../../hooks/useColors';
import type { Colors } from '../../theme';

interface ScreenProps {
  children: React.ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  scrollable?: boolean;
  scrollToTopKey?: string;
}

export function Screen({ children, padding = 'md', scrollable = true, scrollToTopKey }: ScreenProps) {
  const colors = useColors();
  const scrollRef = useRef<ScrollView>(null);

  // Goes back to the top when the key changes, for example when the next game is shown.
  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [scrollToTopKey]);
  const styles = useMemo(() => createStyles(colors), [colors]);

  if (!scrollable) {
    return (
      <View style={[styles.container, styles[padding]]}>
        {children}
      </View>
    );
  }

  return (
    <ScrollView ref={scrollRef} style={styles.scroll} contentContainerStyle={[styles.content, styles[padding]]}>
      {children}
    </ScrollView>
  );
}

function createStyles(colors: Colors) {
  return StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.cream },
  container: { flex: 1, backgroundColor: colors.cream },
  content: { flexGrow: 1 },
  none: {},
  sm: { padding: 8 },
  md: { padding: 16 },
  lg: { padding: 24 },
  });
}
