import type { KeyboardEvent } from "react";

/** Leaves a text field when Enter is pressed. The text itself is saved while typing. */
export function finishOnEnter(event: KeyboardEvent<HTMLInputElement>) {
  // In some languages, Enter first confirms the characters that are being composed.
  if (event.key === "Enter" && !event.nativeEvent.isComposing) event.currentTarget.blur();
}
