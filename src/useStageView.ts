import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type RefObject } from "react";
import { getScreenView, getSvgPosition, type StagePosition } from "./stageGeometry";
import type { StagePlot } from "./stagePlot";
import { getViewWithPoint, getVisibleArea, limitZoom, type StageView } from "./stageView";

type ViewGesture = {
  /** The stage position under the finger, or between two fingers, which stays there. */
  point: StagePosition;
  start: StagePosition;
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

const moveThreshold = 5;

export function isOnItem(target: EventTarget) {
  return target instanceof Element && target.closest(".stage-item, .selection-frame") !== null;
}

/** Between several selected items, where a drag moves them but a tap is on the empty stage. */
function isBetweenItems(target: EventTarget) {
  return target instanceof Element && target.closest(".group-area") !== null;
}

/** Zooming with two fingers or buttons, and moving around by dragging the empty stage. */
export function useStageView({ svg, plot, onPinchStart, onTapEmpty }: StageViewOptions) {
  const [screen, setScreen] = useState({ width: 0, height: 0 });
  const [view, setView] = useState<StageView>({ zoom: 1, x: 0, y: 0 });
  const pointers = useRef(new Map<number, StagePosition>());
  const gesture = useRef<ViewGesture | null>(null);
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
    gesture.current = point ? { point, start: middle, distance, zoom: view.zoom } : null;
  }

  function trackPointerDown(event: PointerEvent) {
    if (event.isPrimary) {
      pointers.current.clear();
      gesture.current = null;
      hasMoved.current = false;
    }
    if (event.button !== 0 || pointers.current.size === 2) return;
    if (event.shiftKey && !isOnItem(event.target)) {
      // Shift draws a box around items instead, and keeps the ones that are selected.
      hasMoved.current = true;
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
    if (!pointers.current.has(event.pointerId)) return;

    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (!gesture.current || !isReady) return;

    const { point, start, distance: startDistance, zoom: startZoom } = gesture.current;
    const { middle, distance } = getFingers();
    if (!hasMoved.current) {
      if (Math.hypot(middle.x - start.x, middle.y - start.y) < moveThreshold) return;
      hasMoved.current = true;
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

  function trackPointerEnd(event: PointerEvent) {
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
      onPointerUpCapture: trackPointerEnd,
      onPointerCancelCapture: trackPointerEnd,
      onClick(event: MouseEvent) {
        if (!isOnItem(event.target) && !hasMoved.current) onTapEmpty();
      },
    },
  };
}

export type StageViewControls = ReturnType<typeof useStageView>;
