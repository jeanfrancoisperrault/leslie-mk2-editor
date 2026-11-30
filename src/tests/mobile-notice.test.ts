import { describe, expect, it } from 'vitest';
import { needsMobileNotice } from '../ui/mobile-notice-model';

describe('needsMobileNotice', () => {
  it('stays quiet on a desktop screen with a mouse', () => {
    expect(needsMobileNotice({ width: 1440, touchOnly: false, dismissed: false })).toBe(false);
    expect(needsMobileNotice({ width: 1100, touchOnly: false, dismissed: false })).toBe(false);
  });

  it('warns below the 1100 px minimum width', () => {
    expect(needsMobileNotice({ width: 1099, touchOnly: false, dismissed: false })).toBe(true);
    expect(needsMobileNotice({ width: 390, touchOnly: true, dismissed: false })).toBe(true);
  });

  it('warns on a touch-only device even when it is wide (tablet in landscape)', () => {
    expect(needsMobileNotice({ width: 1366, touchOnly: true, dismissed: false })).toBe(true);
  });

  it('stays quiet once dismissed', () => {
    expect(needsMobileNotice({ width: 390, touchOnly: true, dismissed: true })).toBe(false);
  });
});
