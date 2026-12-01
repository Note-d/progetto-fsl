import { useEffect, useRef, useState } from 'react';

interface CursorState {
  hovering: boolean;
  pressed: boolean;
  label: string;
  visible: boolean;
}

/**
 * Smooth spring-lerped custom cursor with ambient spotlight and contextual hover labels.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const ambientRef = useRef<HTMLDivElement | null>(null);

  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<CursorState>({
    hovering: false,
    pressed: false,
    label: '',
    visible: false,
  });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let ambientX = targetX;
    let ambientY = targetY;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-cursor], button, a, [role="button"]',
      );
      const customLabel = el?.getAttribute('data-cursor') ?? '';

      setState((prev) => ({
        ...prev,
        visible: true,
        hovering: Boolean(el),
        label: customLabel,
      }));
    };

    const onMouseDown = () => setState((prev) => ({ ...prev, pressed: true }));
    const onMouseUp = () => setState((prev) => ({ ...prev, pressed: false }));
    const onMouseLeave = () => setState((prev) => ({ ...prev, visible: false }));

    const animate = () => {
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;
      ambientX += (targetX - ambientX) * 0.08;
      ambientY += (targetY - ambientY) * 0.08;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      if (ambientRef.current) {
        ambientRef.current.style.transform = `translate3d(${ambientX - 220}px, ${ambientY - 220}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  const opacity = state.visible ? 1 : 0;

  return (
    <>
      <div ref={ambientRef} className="cursor-ambient" style={{ opacity: state.visible ? 0.6 : 0 }} />
      <div
        ref={ringRef}
        className={[
          'cursor-ring',
          state.hovering ? 'is-hovering' : '',
          state.pressed ? 'is-pressed' : '',
          state.label ? 'has-label' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        style={{ opacity }}
      >
        <span className="cursor-label">{state.label}</span>
      </div>
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{ opacity: state.label ? 0 : opacity }}
      />
    </>
  );
}
