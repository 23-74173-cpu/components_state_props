import { StyleSheet, Text, View } from 'react-native';
import type { Theme } from '@/constants/theme';

interface CounterDisplayProps {
  count: number;
  theme: Theme;
}

export default function CounterDisplay({ count, theme }: CounterDisplayProps) {
  return (
    <View style={styles.wrapper}>
      <View style={[styles.card, { backgroundColor: theme.cardBg, shadowColor: theme.cardShadow }]}>
        <Text style={[styles.countValue, { color: theme.countAccent }]}>{count}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
  },
  card: {
    width: 130,
    height: 130,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 6,
  },
  countValue: {
    fontSize: 44,
    fontWeight: '700',
    letterSpacing: 2,
  },
});
