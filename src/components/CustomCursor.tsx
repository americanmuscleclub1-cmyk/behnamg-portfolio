import { useEffect, useRef } from 'react';
import { I18N, Lang } from '../data/portfolioData';

interface CustomCursorProps {
  lang: Lang;
}

export function CustomCursor({ lang }: CustomCursorProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const dotPosRef = useRef<HTMLDivElement | null>(null);
  const ringPosRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const langRef = useRef<Lang>(lang);
  const activeModeRef = useRef<string | null>(null);

  langRef.current = lang;

  // Keep active cursor label in sync if language toggles while hovering
  useEffect(() => {
    if (activeModeRef.current && labelRef.current) {
      const t = I18N[lang];
      labelRef.current.textContent =
        activeModeRef.current === 'copy'
          ? t.contactCopy
          : activeModeRef.current === 'copy-phone'
            ? t.contactCopyPhone
            : t.workView;
    }
  }, [lang]);

  useEffect(() => {
    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!finePointer || reducedMotion) return;

    document.body.classList.add('has-custom-cursor');

    let targetX = -200;
    let targetY = -200;
    let dotX = -200;
    let dotY = -200;
    let ringX = -200;
    let ringY = -200;
    let ringVx = 0;
    let ringVy = 0;

    let visible = false;
    let running = false;
    let rafId = 0;
    let scrollCheckRaf = 0;
    let lastTime = performance.now();

    // Critically damped spring constants for C1-smooth, zero-overshoot glide
    const STIFFNESS = 340;
    const DAMPING = 2 * Math.sqrt(STIFFNESS); // ~36.88 (critically damped)
    const DOT_LAMBDA = 58; // Crisp, liquid-smooth inner dot response

    const applyTransform = () => {
      if (dotPosRef.current) {
        dotPosRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      }
      if (ringPosRef.current) {
        ringPosRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
    };

    const syncInteractiveState = (target: Element | null) => {
      const wrap = wrapRef.current;
      const label = labelRef.current;
      if (!wrap || !label) return;

      const viewEl = target?.closest('[data-cursor]') as HTMLElement | null;
      const hoverEl = target?.closest(
        'a, button, [role="tab"], [role="button"], input, textarea, select'
      );

      const isView = Boolean(viewEl);
      const isHover = !isView && Boolean(hoverEl);

      wrap.classList.toggle('is-view', isView);
      wrap.classList.toggle('is-hover', isHover);

      if (viewEl) {
        const mode = viewEl.dataset.cursor ?? 'view';
        activeModeRef.current = mode;
        const t = I18N[langRef.current];
        label.textContent =
          mode === 'copy'
            ? t.contactCopy
            : mode === 'copy-phone'
              ? t.contactCopyPhone
              : t.workView;
      } else {
        activeModeRef.current = null;
      }
    };

    const startLoop = () => {
      if (running) return;
      running = true;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(loop);
    };

    const loop = (now: number) => {
      const rawDt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.032);
      lastTime = now;

      // Sub-step integration so spring physics remain identical across 60Hz–240Hz
      const steps = rawDt > 0.012 ? 2 : 1;
      const dt = rawDt / steps;

      for (let i = 0; i < steps; i++) {
        const dotAlpha = 1 - Math.exp(-DOT_LAMBDA * dt);
        dotX += (targetX - dotX) * dotAlpha;
        dotY += (targetY - dotY) * dotAlpha;

        const ax = (targetX - ringX) * STIFFNESS - ringVx * DAMPING;
        const ay = (targetY - ringY) * STIFFNESS - ringVy * DAMPING;
        ringVx += ax * dt;
        ringVy += ay * dt;
        ringX += ringVx * dt;
        ringY += ringVy * dt;
      }

      applyTransform();

      const dotSettled =
        Math.abs(targetX - dotX) < 0.05 && Math.abs(targetY - dotY) < 0.05;
      const ringSettled =
        Math.abs(targetX - ringX) < 0.05 &&
        Math.abs(targetY - ringY) < 0.05 &&
        Math.abs(ringVx) < 0.2 &&
        Math.abs(ringVy) < 0.2;

      if (dotSettled && ringSettled) {
        dotX = targetX;
        dotY = targetY;
        ringX = targetX;
        ringY = targetY;
        ringVx = 0;
        ringVy = 0;
        applyTransform();
        running = false;
        return;
      }

      rafId = window.requestAnimationFrame(loop);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        return;
      }

      targetX = e.clientX;
      targetY = e.clientY;

      if (!visible) {
        // Snap cleanly to entry coordinates so the cursor never streaks across screen
        dotX = targetX;
        dotY = targetY;
        ringX = targetX;
        ringY = targetY;
        ringVx = 0;
        ringVy = 0;
        visible = true;
        applyTransform();
        wrapRef.current?.classList.add('is-visible');
      }

      syncInteractiveState(e.target as Element | null);
      startLoop();
    };

    const hideCursor = () => {
      visible = false;
      activeModeRef.current = null;
      wrapRef.current?.classList.remove(
        'is-visible',
        'is-down',
        'is-hover',
        'is-view'
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        return;
      }
      wrapRef.current?.classList.add('is-down');
    };

    const onPointerUp = () => {
      wrapRef.current?.classList.remove('is-down');
      // Re-evaluate hovered element after click (e.g., modal opening/closing)
      if (visible) {
        window.requestAnimationFrame(() => {
          syncInteractiveState(document.elementFromPoint(targetX, targetY));
        });
      }
    };

    const onScroll = () => {
      if (!visible || scrollCheckRaf) return;
      scrollCheckRaf = window.requestAnimationFrame(() => {
        scrollCheckRaf = 0;
        if (visible) {
          syncInteractiveState(document.elementFromPoint(targetX, targetY));
        }
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('blur', hideCursor);
    document.addEventListener('mouseleave', hideCursor, { passive: true });

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('blur', hideCursor);
      document.removeEventListener('mouseleave', hideCursor);
      window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(scrollCheckRaf);
    };
  }, []);

  return (
    <div ref={wrapRef} className="custom-cursor" aria-hidden="true">
      <div ref={ringPosRef} className="custom-cursor__pos">
        <div className="custom-cursor__ring">
          <span ref={labelRef} className="custom-cursor__label" />
        </div>
      </div>
      <div ref={dotPosRef} className="custom-cursor__pos">
        <div className="custom-cursor__dot" />
      </div>
    </div>
  );
}
