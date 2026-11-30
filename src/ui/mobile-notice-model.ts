// When to tell the visitor that the editor is not made for phones and tablets.
// The layout needs 1100 px (DESIGN.md) and a pointer for the faders.

export const MIN_APP_WIDTH = 1100;

export interface ScreenFacts {
  /** Viewport width in CSS pixels. */
  width: number;
  /** Primary input is touch with no hover (phones, most tablets). */
  touchOnly: boolean;
  /** The visitor already closed the notice in this session. */
  dismissed: boolean;
}

export function needsMobileNotice(s: ScreenFacts): boolean {
  if (s.dismissed) return false;
  return s.width < MIN_APP_WIDTH || s.touchOnly;
}
