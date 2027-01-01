'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/utils/prefersReducedMotion';

/** One pixel and the gap after it, in CSS pixels. */
const MIN_CELL = 6;
const GAP = 2;
/** Very large panels get slightly larger pixels, so every frame stays cheap. */
const MAX_CELLS = 25_000;
/** How far the pointer reaches, in CSS pixels. */
const REACH = 110;
/** The part of the glow that is left after a second. */
const GLOW_LEFT = 0.12;
const RIPPLE_SPEED = 420;
const RIPPLE_WIDTH = 40;
const RIPPLE_SECONDS = 1.6;
const FRAME_MS = 1000 / 40;

interface Point {
  x: number;
  y: number;
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));

// Fast moves skip many pixels, so the glow follows the line between two positions.
const distanceToLine = (x: number, y: number, from: Point, to: Point) => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const along = clamp(
    ((x - from.x) * dx + (y - from.y) * dy) / (dx * dx + dy * dy || 1)
  );
  return Math.hypot(x - from.x - along * dx, y - from.y - along * dy);
};

/** A gradient made of pixels. It flows slowly, glows under the pointer and ripples on a click. */
export function PixelField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const panel = canvas?.parentElement;
    const context = canvas?.getContext('2d');
    if (!canvas || !panel || !context) {
      return;
    }

    const isStill = prefersReducedMotion();
    let width = 0;
    let height = 0;
    let cell = MIN_CELL;
    let image = new ImageData(1, 1);
    let glow = new Float32Array();
    let pointer: Point | null = null;
    let lastPointer: Point | null = null;
    let ripples: (Point & { start: number })[] = [];
    let lastTime = 0;
    let frame = 0;

    const draw = (time: number) => {
      const seconds = time / 1000;
      const fade = GLOW_LEFT ** Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;
      ripples = ripples.filter(({ start }) => seconds - start < RIPPLE_SECONDS);
      const columns = image.width;
      // A banner has its text on the left, a tall panel on top.
      const isBanner = width > height * 1.5;

      for (let index = 0; index < glow.length; index++) {
        const column = index % columns;
        const row = Math.floor(index / columns);
        const x = (column + 0.5) * cell;
        const y = (row + 0.5) * cell;
        const progress = isBanner
          ? x / width
          : (y / height) * 0.85 + (x / width) * 0.15;

        glow[index] *= fade;
        if (pointer) {
          const near =
            1 - distanceToLine(x, y, lastPointer ?? pointer, pointer) / REACH;
          glow[index] = Math.max(glow[index], clamp(near) ** 1.5);
        }
        let ripple = 0;
        for (const { x: fromX, y: fromY, start } of ripples) {
          const age = seconds - start;
          const edge =
            Math.abs(Math.hypot(x - fromX, y - fromY) - age * RIPPLE_SPEED) /
            RIPPLE_WIDTH;
          ripple = Math.max(
            ripple,
            clamp(1 - edge) * (1 - age / RIPPLE_SECONDS)
          );
        }

        const wave =
          Math.sin(x * 0.0114 + seconds * 0.5) *
            Math.cos(y * 0.0093 - seconds * 0.35) +
          Math.sin((x + y) * 0.0064 - seconds * 0.6);
        // A fixed step per pixel, so the gradient looks scattered.
        const grain =
          ((column * 73 + row * 151 + column * row * 37) % 100) / 100;
        const flow = clamp((progress - 0.42) * 1.5 + wave * 0.2);
        // Weaker behind the text, which has to stay readable.
        const touch = Math.max(glow[index], ripple) * (0.3 + 0.7 * progress);
        const level = flow * 0.8 + touch * 0.5;
        image.data[index * 4 + 3] = 255 * clamp(level * (1.15 - grain * 0.9));
      }
      context.putImageData(image, 0, 0);
      // Colours the pixels with the text colour, which follows the theme.
      context.globalCompositeOperation = 'source-in';
      context.fillStyle = getComputedStyle(canvas).color;
      context.fillRect(0, 0, canvas.width, canvas.height);
      lastPointer = pointer;
    };

    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      if (time - lastTime >= FRAME_MS) {
        draw(time);
      }
    };

    const resize = () => {
      // A hidden panel has no size, and an image cannot be empty.
      if (!panel.clientWidth || !panel.clientHeight) {
        return;
      }
      width = panel.clientWidth;
      height = panel.clientHeight;
      cell = Math.max(
        MIN_CELL,
        Math.ceil(Math.sqrt((width * height) / MAX_CELLS))
      );
      // The canvas has one real pixel per cell. CSS enlarges it and cuts the gaps.
      canvas.width = Math.ceil(width / cell);
      canvas.height = Math.ceil(height / cell);
      canvas.style.width = `${canvas.width * cell}px`;
      canvas.style.height = `${canvas.height * cell}px`;
      canvas.style.maskSize = `${cell}px ${cell}px`;
      image = new ImageData(canvas.width, canvas.height);
      glow = new Float32Array(canvas.width * canvas.height);
      draw(lastTime);
    };

    const toPoint = (event: PointerEvent): Point => {
      const box = panel.getBoundingClientRect();
      return { x: event.clientX - box.left, y: event.clientY - box.top };
    };
    const handleMove = (event: PointerEvent) => {
      pointer = toPoint(event);
    };
    const handleLeave = () => {
      pointer = null;
      lastPointer = null;
    };
    const handleDown = (event: PointerEvent) => {
      ripples = [
        ...ripples.slice(-3),
        { ...toPoint(event), start: performance.now() / 1000 },
      ];
    };

    const observer = new ResizeObserver(resize);
    observer.observe(panel);
    if (!isStill) {
      panel.addEventListener('pointermove', handleMove);
      panel.addEventListener('pointerleave', handleLeave);
      panel.addEventListener('pointercancel', handleLeave);
      panel.addEventListener('pointerdown', handleDown);
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      panel.removeEventListener('pointermove', handleMove);
      panel.removeEventListener('pointerleave', handleLeave);
      panel.removeEventListener('pointercancel', handleLeave);
      panel.removeEventListener('pointerdown', handleDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 max-w-none text-[color-mix(in_oklab,var(--color-brand),black_8%)] dark:text-[color-mix(in_oklab,var(--color-brand),white_18%)] [image-rendering:pixelated]"
      style={{
        maskImage: `conic-gradient(from 90deg at ${GAP}px ${GAP}px, #000 90deg, transparent 0)`,
      }}
    />
  );
}
