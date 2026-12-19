import React, { useEffect, useRef } from "react";

// wraps any offset (from continuous auto-scroll drift or a long drag) into the
// canonical (-halfWidth, 0] band, regardless of scroll direction or distance
const wrapOffset = (value: number, halfWidth: number): number => {
    const wrapped = ((value % halfWidth) + halfWidth) % halfWidth;
    return wrapped === 0 ? 0 : wrapped - halfWidth;
};

interface MarqueeRowProps<T> {
    className?: string;
    direction?: "left" | "right";
    speed?: number; // px per second, constant regardless of prior drag interaction
    items: T[];
    getKey: (item: T) => string;
    renderItem: (item: T) => React.ReactNode;
}

/*
  A hand-rolled, constant-speed auto-scrolling row.
  Unlike Swiper's autoplay+freeMode combo, dragging never leaves behind
  momentum/velocity — release just resumes the same steady per-frame speed
  from wherever the drag left off, so it can never "speed up" afterward.
*/
export default function MarqueeRow<T>({
    className,
    direction = "left",
    speed = 40,
    items,
    getKey,
    renderItem,
}: MarqueeRowProps<T>) {
    const trackRef = useRef<HTMLDivElement>(null);
    const offsetRef = useRef(0);
    const halfWidthRef = useRef(0);
    const pausedRef = useRef(false);
    const pointerDownRef = useRef(false);
    const draggingRef = useRef(false);
    const dragStartXRef = useRef(0);
    const dragStartOffsetRef = useRef(0);
    const capturedPointerIdRef = useRef<number | null>(null);
    const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const DRAG_THRESHOLD = 6; // px of movement before a press counts as a drag, not a click

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        const measure = () => {
            halfWidthRef.current = track.scrollWidth / 2;
        };
        measure();
        window.addEventListener("resize", measure);

        const dirSign = direction === "left" ? -1 : 1;
        let raf = 0;
        let lastTs: number | null = null;

        const step = (ts: number) => {
            if (lastTs == null) lastTs = ts;
            const dt = Math.min((ts - lastTs) / 1000, 0.05);
            lastTs = ts;

            const hw = halfWidthRef.current;
            if (!pausedRef.current && !draggingRef.current && hw > 0) {
                offsetRef.current += dirSign * speed * dt;
                offsetRef.current = wrapOffset(offsetRef.current, hw);
            }
            track.style.transform = `translateX(${offsetRef.current}px)`;
            raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", measure);
        };
    }, [direction, speed, items]);

    const clearHoverTimer = () => {
        if (hoverTimerRef.current) {
            clearTimeout(hoverTimerRef.current);
            hoverTimerRef.current = null;
        }
    };

    const handleMouseEnter = () => {
        clearHoverTimer();
        hoverTimerRef.current = setTimeout(() => { pausedRef.current = true; }, 2000);
    };

    const handleMouseLeave = () => {
        clearHoverTimer();
        hoverTimerRef.current = setTimeout(() => { pausedRef.current = false; }, 1000);
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        // don't capture yet — a plain click/double-click on a card or button
        // must still reach it untouched. Only real movement turns this into a drag.
        pointerDownRef.current = true;
        draggingRef.current = false;
        dragStartXRef.current = e.clientX;
        dragStartOffsetRef.current = offsetRef.current;
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!pointerDownRef.current) return;
        const dx = e.clientX - dragStartXRef.current;

        if (!draggingRef.current) {
            if (Math.abs(dx) < DRAG_THRESHOLD) return;
            draggingRef.current = true;
            capturedPointerIdRef.current = e.pointerId;
            e.currentTarget.setPointerCapture(e.pointerId);
        }

        const next = dragStartOffsetRef.current + dx;
        const hw = halfWidthRef.current;
        offsetRef.current = hw > 0 ? wrapOffset(next, hw) : next;
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
        pointerDownRef.current = false;
        draggingRef.current = false;
        if (capturedPointerIdRef.current != null) {
            try {
                e.currentTarget.releasePointerCapture(capturedPointerIdRef.current);
            } catch {
                // pointer may already be released by the browser; nothing to do
            }
            capturedPointerIdRef.current = null;
        }
    };

    return (
        <div
            className={className}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
        >
            <div className={"marquee-track"} ref={trackRef}>
                {items.map((item) => (
                    <React.Fragment key={`a-${getKey(item)}`}>{renderItem(item)}</React.Fragment>
                ))}
                {items.map((item) => (
                    <React.Fragment key={`b-${getKey(item)}`}>{renderItem(item)}</React.Fragment>
                ))}
            </div>
        </div>
    );
}
