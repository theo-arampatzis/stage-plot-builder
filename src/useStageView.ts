import { useEffect, useEffectEvent, useRef, useState, type MouseEvent, type PointerEvent, type RefObject } from "react";
import { getScreenView, getSvgPosition, type StagePosition } from "./stageGeometry";
import type { StagePlot } from "./stagePlot";
import { getViewWithPoint, getVisibleArea, limitZoom, scrollView, type StageView } from "./stageView";

type ViewGesture = {
  /** The stage position under the finger, or between two fingers, which stays there. */
  point: StagePosition;
  /** Distance between two fingers, or 0 for one. */
  distance: number;
  zoom: number;
};

type StageViewOptions = {
  svg: RefObject<SVGSVGElement | null>;
  plot: StagePlot;
  /** Two fingers zoom, so anything the first one was dragging has to stop. */
  onPinchStart: () => void;
  onTapEmpty: () => void;
};

export const moveThreshold = 5;
// For mice that scroll by lines instead of pixels.
const lineHeight = 16;

export function isOnItem(target: EventTarget) {
  return target instanceof Element && target.closest(".stage-item, .selection-frame") !== null;
}

/** Whether a drag on the empty stage selects items. A finger moves the view instead. */
export function isSelectingDrag({ pointerType, shiftKey }: PointerEvent) {
  return pointerType === "mouse" || shiftKey;
}

/** Between several selected items, where a drag moves them but a tap is on the empty stage. */
export function isBetweenItems(target: EventTarget) {
  return target instanceof Element && target.closest(".group-area") !== null;
}

/** Zooming with two fingers or buttons, and moving around by scrolling or with a finger. */
export function useStageView({ svg, plot, onPinchStart, onTapEmpty }: StageViewOptions) {
  const [screen, setScreen] = useState({ width: 0, height: 0 });
  const [view, setView] = useState<StageView>({ zoom: 1, x: 0, y: 0 });
  const pointers = useRef(new Map<number, StagePosition>());
  const gesture = useRef<ViewGesture | null>(null);
  const pressed = useRef<(StagePosition & { pointerId: number }) | null>(null);
  const hasMoved = useRef(false);

  useEffect(() => {
    if (!svg.current) return;

    const observer = new ResizeObserver(([{ contentRect }]) =>
      setScreen({ width: contentRect.width, height: contentRect.height }),
    );
    observer.observe(svg.current);
    return () => observer.disconnect();
  }, [svg]);

  const whole = getScreenView(plot);
  const isReady = screen.width > 0 && screen.height > 0;
  const area = isReady ? getVisibleArea(whole, screen, view) : null;

  const handleWheel = useEffectEvent((event: WheelEvent) => {
    // With Ctrl, which a trackpad's pinch also sends, the browser zooms the page.
    if (!isReady || view.zoom === 1 || event.ctrlKey) return;

    // Also keeps a sideways swipe from going back a page.
    event.preventDefault();
    const unit = [1, lineHeight, screen.height][event.deltaMode];
    // Not every browser scrolls sideways with Shift.
    const isSideways = event.shiftKey && event.deltaX === 0;
    const x = (isSideways ? event.deltaY : event.deltaX) * unit;
    const y = (isSideways ? 0 : event.deltaY) * unit;
    setView((view) => scrollView(whole, screen, view, { x, y }));
  });

  useEffect(() => {
    const element = svg.current;
    const listener = (event: WheelEvent) => handleWheel(event);
    // React's own listener can't stop the browser from scrolling.
    element?.addEventListener("wheel", listener, { passive: false });
    return () => element?.removeEventListener("wheel", listener);
  }, [svg]);

  function getFingers() {
    const [a, b = a] = pointers.current.values();
    return {
      middle: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
      distance: Math.hypot(a.x - b.x, a.y - b.y),
    };
  }

  function startGesture() {
    const matrix = svg.current?.getScreenCTM();
    const { middle, distance } = getFingers();
    const point = matrix && getSvgPosition(matrix, middle.x, middle.y);
    gesture.current = point ? { point, distance, zoom: view.zoom } : null;
  }

  function trackPointerDown(event: PointerEvent) {
    if (event.isPrimary) {
      pointers.current.clear();
      gesture.current = null;
      hasMoved.current = false;
      pressed.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
    }
    if (event.button !== 0 || pointers.current.size === 2) return;
    if (isSelectingDrag(event) && !isOnItem(event.target)) {
      // This draws a box around items instead. With Shift, a click keeps the selected ones.
      if (event.shiftKey) hasMoved.current = true;
      return;
    }

    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 2) {
      hasMoved.current = true;
      onPinchStart();
      startGesture();
    } else if (!isOnItem(event.target) && !isBetweenItems(event.target)) {
      startGesture();
    }
  }

  function trackPointerMove(event: PointerEvent<SVGSVGElement>) {
    const start = pressed.current;
    if (
      start?.pointerId === event.pointerId &&
      Math.hypot(event.clientX - start.x, event.clientY - start.y) >= moveThreshold
    ) {
      hasMoved.current = true;
    }
    if (!pointers.current.has(event.pointerId)) return;

    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (!gesture.current || !isReady) return;

    const { point, distance: startDistance, zoom: startZoom } = gesture.current;
    const { middle, distance } = getFingers();
    if (!hasMoved.current) return;
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    const box = event.currentTarget.getBoundingClientRect();
    const zoom = startDistance > 0 ? limitZoom((startZoom * distance) / startDistance) : startZoom;
    setView(
      getViewWithPoint(whole, screen, zoom, point, {
        x: middle.x - (box.left + box.width / 2),
        y: middle.y - (box.top + box.height / 2),
      }),
    );
  }

  function trackPointerUp(event: PointerEvent) {
    // Right after a swipe, browsers send no click for a tap, so touch doesn't wait for it.
    const isTap = pressed.current?.pointerId === event.pointerId && !hasMoved.current;
    if (isTap && event.pointerType !== "mouse" && !isOnItem(event.target)) {
      onTapEmpty();
      // The click that usually follows is the same tap.
      hasMoved.current = true;
    }
    trackPointerEnd(event);
  }

  function trackPointerEnd(event: PointerEvent) {
    if (pressed.current?.pointerId === event.pointerId) pressed.current = null;
    if (pointers.current.delete(event.pointerId)) gesture.current = null;
  }

  return {
    area: area ?? { ...whole, pixel: 0 },
    zoom: view.zoom,
    /** The middle of what is on the screen, or undefined when the whole stage is. */
    visibleCenter: view.zoom > 1 ? area?.center : undefined,
    zoomBy(factor: number) {
      if (area) {
        setView(
          getViewWithPoint(whole, screen, limitZoom(view.zoom * factor), area.center, { x: 0, y: 0 }),
        );
      }
    },
    showAll() {
      setView({ zoom: 1, x: 0, y: 0 });
    },
    showPoint({ x, y }: StagePosition) {
      if (!area || view.zoom === 1) return;
      const isVisible =
        x > area.x && x < area.x + area.width && y > area.y && y < area.y + area.height;
      if (!isVisible) setView(getViewWithPoint(whole, screen, view.zoom, { x, y }, { x: 0, y: 0 }));
    },
    viewHandlers: {
      // In the capture phase, to also see fingers that are on an item.
      onPointerDownCapture: trackPointerDown,
      onPointerMoveCapture: trackPointerMove,
      onPointerUpCapture: trackPointerUp,
      onPointerCancelCapture: trackPointerEnd,
      onClick(event: MouseEvent) {
        if (!isOnItem(event.target) && !hasMoved.current) onTapEmpty();
      },
    },
  };
}

export type StageViewControls = ReturnType<typeof useStageView>;
