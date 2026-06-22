import { useCallback, useEffect, useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Audio } from 'expo-av';
import { Plus, Minus, RotateCcw } from 'lucide-react-native';
import type { Theme } from '@/constants/theme';

interface CounterButtonsProps {
  onAdd: () => void;
  onMinus: () => void;
  onReset: () => void;
  theme: Theme;
}

export default function CounterButtons({ onAdd, onMinus, onReset, theme }: CounterButtonsProps) {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const addSoundRef = useRef<Audio.Sound | null>(null);
  const minusSoundRef = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        const [addResult, minusResult] = await Promise.all([
          Audio.Sound.createAsync(require('@/assets/sounds/add-sound.mp3'), { volume: 0.6 }),
          Audio.Sound.createAsync(require('@/assets/sounds/minus-sound.mp3'), { volume: 0.6 }),
        ]);
        addSoundRef.current = addResult.sound;
        minusSoundRef.current = minusResult.sound;
      } catch {}
    };
    init();
    return () => {
      addSoundRef.current?.unloadAsync();
      minusSoundRef.current?.unloadAsync();
    };
  }, []);

  const playAddTick = useCallback(() => {
    try { addSoundRef.current?.replayAsync(); } catch {}
  }, []);

  const playMinusTick = useCallback(() => {
    try { minusSoundRef.current?.replayAsync(); } catch {}
  }, []);

  const stopSound = useCallback(async (ref: React.MutableRefObject<Audio.Sound | null>) => {
    try { await ref.current?.stopAsync(); } catch {}
  }, []);

  const stopRepeat = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    stopSound(addSoundRef);
    stopSound(minusSoundRef);
  }, [stopSound]);

  const startAddRepeat = useCallback(() => {
    playAddTick();
    onAdd();
    timeoutRef.current = setTimeout(() => {
      intervalRef.current = setInterval(() => {
        playAddTick();
        onAdd();
      }, 120);
    }, 350);
  }, [onAdd, playAddTick]);

  const startMinusRepeat = useCallback(() => {
    playMinusTick();
    onMinus();
    timeoutRef.current = setTimeout(() => {
      intervalRef.current = setInterval(() => {
        playMinusTick();
        onMinus();
      }, 120);
    }, 350);
  }, [onMinus, playMinusTick]);

  const resetOnly = useCallback(() => {
    stopRepeat();
    onReset();
  }, [stopRepeat, onReset]);

  return (
    <View style={styles.buttons}>
      <Pressable
        onPressIn={startAddRepeat}
        onPressOut={stopRepeat}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: pressed ? theme.addButtonPressedBg : theme.addButtonBg },
        ]}
      >
        <Plus size={18} color="#FFFFFF" strokeWidth={2.5} />
        <Text style={styles.buttonText}>Add Count</Text>
      </Pressable>

      <Pressable
        onPressIn={startMinusRepeat}
        onPressOut={stopRepeat}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: pressed ? theme.minusButtonPressedBg : theme.minusButtonBg },
        ]}
      >
        <Minus size={18} color="#FFFFFF" strokeWidth={2.5} />
        <Text style={styles.buttonText}>Minus Count</Text>
      </Pressable>

      <Pressable
        onPress={resetOnly}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: pressed ? theme.resetButtonPressedBg : theme.resetButtonBg },
        ]}
      >
        <RotateCcw size={18} color="#FFFFFF" strokeWidth={2.5} />
        <Text style={styles.buttonText}>Reset Count</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  buttons: {
    width: '100%',
    gap: 10,
  },
  button: {
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.3,
    color: '#FFFFFF',
  },
});
