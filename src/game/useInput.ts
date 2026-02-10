import { useCallback, useRef } from 'react';
import { GestureResponderEvent } from 'react-native';
import { SwipeDirection, TouchState } from './types';
import { SWIPE_THRESHOLD } from './constants';

export function useInput(onSwipe: (dir: SwipeDirection) => void) {
  const touchRef = useRef<TouchState | null>(null);

  const onTouchStart = useCallback((e: GestureResponderEvent) => {
    const touch = e.nativeEvent;
    touchRef.current = {
      startX: touch.pageX,
      startY: touch.pageY,
      startTime: Date.now(),
    };
  }, []);

  const onTouchEnd = useCallback(
    (e: GestureResponderEvent) => {
      if (!touchRef.current) return;
      const touch = e.nativeEvent;
      const dx = touch.pageX - touchRef.current.startX;
      const dy = touch.pageY - touchRef.current.startY;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);

      if (Math.max(absDx, absDy) < SWIPE_THRESHOLD) return;

      let direction: SwipeDirection;
      if (absDx > absDy) {
        direction = dx > 0 ? 'right' : 'left';
      } else {
        direction = dy > 0 ? 'down' : 'up';
      }

      onSwipe(direction);
      touchRef.current = null;
    },
    [onSwipe]
  );

  return { onTouchStart, onTouchEnd };
}
