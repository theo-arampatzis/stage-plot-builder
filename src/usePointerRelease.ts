import { useEffect, useEffectEvent } from "react";

/**
 * Calls back when a pointer is released or cancelled anywhere on the page. An element that is
 * removed while it is dragged, for example with the Delete key, no longer hears about this.
 */
export function usePointerRelease(onRelease: (event: { pointerId: number }) => void) {
  const handleRelease = useEffectEvent(onRelease);

  useEffect(() => {
    const listener = (event: PointerEvent) => handleRelease(event);
    window.addEventListener("pointerup", listener);
    window.addEventListener("pointercancel", listener);
    return () => {
      window.removeEventListener("pointerup", listener);
      window.removeEventListener("pointercancel", listener);
    };
  }, []);
}
