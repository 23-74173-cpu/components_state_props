import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Zap } from 'lucide-react-native';

import { lightTheme, darkTheme } from '@/constants/theme';
import CounterDisplay from '@/components/CounterDisplay';
import CounterButtons from '@/components/CounterButtons';

const COUNT_KEY = 'count_state';
const DEFAULT_COUNT = 100;

export default function HomeScreen() {
  const [count, setCount] = useState(DEFAULT_COUNT);
  const [loaded, setLoaded] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const theme = isDark ? darkTheme : lightTheme;

  useEffect(() => {
    AsyncStorage.getItem(COUNT_KEY).then((saved) => {
      if (saved !== null) {
        setCount(Number(saved));
      }
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) {
      AsyncStorage.setItem(COUNT_KEY, String(count));
    }
  }, [count, loaded]);

  const handleAdd = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  const handleMinus = useCallback(() => {
    setCount((c) => Math.max(0, c - 1));
  }, []);

  const handleReset = useCallback(() => {
    setCount(DEFAULT_COUNT);
  }, []);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <View style={styles.topBar}>
        <Switch
          value={isDark}
          onValueChange={setIsDark}
          trackColor={{ false: theme.toggleTrack, true: theme.toggleTrack }}
          thumbColor={theme.toggleThumb}
        />
      </View>

      <View style={styles.centered}>
        <View
          style={[
            styles.glowWrapper,
            { shadowColor: theme.containerShadow },
          ]}
        >
          <View
            style={[
              styles.containerCard,
              {
                backgroundColor: theme.containerBg,
                borderColor: theme.containerBorder,
              },
            ]}
          >
            <View style={[styles.banner, { backgroundColor: theme.bannerBg }]}>
              <Zap size={14} color={theme.bannerText} strokeWidth={2.5} />
              <Text style={[styles.bannerLabel, { color: theme.bannerText }]}>STATE LOCKER</Text>
              <Text style={[styles.bannerCount, { color: theme.bannerText }]}>{count}</Text>
            </View>
            <CounterDisplay count={count} theme={theme} />
            <CounterButtons
              onAdd={handleAdd}
              onMinus={handleMinus}
              onReset={handleReset}
              theme={theme}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  topBar: {
    position: 'absolute',
    top: 54,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  glowWrapper: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 24,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 22,
    elevation: 14,
  },
  containerCard: {
    width: '100%',
    borderRadius: 22,
    borderWidth: 1.5,
    paddingHorizontal: 28,
    paddingVertical: 36,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginBottom: 22,
    gap: 8,
  },
  bannerLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  bannerCount: {
    marginLeft: 'auto',
    fontSize: 16,
    fontWeight: '800',
  },
});
