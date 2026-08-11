import { useEffect, useRef } from 'react';

export interface MouseRef {
  /** Normalized X: -1 (left) to +1 (right) */
  x: number;
  /** Normalized Y: -1 (top) to +1 (bottom) */
  y: number;
  /** True while the cursor is inside the tracked element */
  active: boolean;
}

/**
 * Tracks the cursor in normalized coordinates (-1..+1) via a mutable ref.
 * Does NOT trigger React re-renders — designed for reading inside useFrame loops.
 * `active` becomes false when the cursor leaves the target element, enabling
 * smooth return-to-default behavior.
 */
export function useMouseRef(
  elementRef: React.RefObject<HTMLElement | null>
): React.MutableRefObject<MouseRef> {
  const mouseRef = useRef<MouseRef>({ x: 0, y: 0, active: false });

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      mouseRef.current.x = Math.max(-1, Math.min(1, nx));
      mouseRef.current.y = Math.max(-1, Math.min(1, ny));
      mouseRef.current.active = true;
    };

    const onLeave = () => {
      mouseRef.current.active = false;
    };

    el.addEventListener('mousemove', onMove, { passive: true });
    el.addEventListener('mouseleave', onLeave, { passive: true });

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [elementRef]);

  return mouseRef;
}
