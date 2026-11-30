// Notice shown once per session on phones, tablets and narrow windows: the
// editor is built for a desktop screen. Same dialog look as the startup dialog,
// stacked above it; dismissing it leaves the app usable as it is.

import { STR } from '../content/i18n';
import { el } from './dom';
import { needsMobileNotice } from './mobile-notice-model';

const DISMISSED_KEY = 'leslie-editor.mobile-notice-dismissed';

function readDismissed(): boolean {
  try {
    return sessionStorage.getItem(DISMISSED_KEY) === '1';
  } catch {
    return false;
  }
}

function rememberDismissed(): void {
  try {
    sessionStorage.setItem(DISMISSED_KEY, '1');
  } catch {
    // Storage blocked: the notice will simply come back next time.
  }
}

export function showMobileNoticeIfNeeded(): void {
  const touchOnly = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  if (!needsMobileNotice({ width: window.innerWidth, touchOnly, dismissed: readDismissed() })) return;

  const t = STR.mobileNotice;
  const dismiss = el('button', { type: 'button', class: 'btn', text: t.continue });
  const dialog = el('div', { class: 'overlay-dialog', role: 'alertdialog', 'aria-modal': 'true',
    'aria-labelledby': 'mobile-notice-title', 'aria-describedby': 'mobile-notice-body' },
    el('h2', { id: 'mobile-notice-title', class: 'overlay-title', text: t.title }),
    el('p', { id: 'mobile-notice-body', class: 'overlay-intro', text: t.body }),
    el('p', { class: 'overlay-note', text: t.note }),
    el('div', { class: 'overlay-footer' }, dismiss));
  const backdrop = el('div', { class: 'overlay-backdrop mobile-notice' }, dialog);

  const close = () => {
    rememberDismissed();
    backdrop.remove();
    // Hand the focus to the startup dialog if it opened meanwhile.
    document.querySelector<HTMLElement>('.overlay-dialog button')?.focus();
  };
  dismiss.addEventListener('click', close);
  backdrop.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') e.preventDefault(); // one control: keep focus on it
  });
  document.body.append(backdrop);
  dismiss.focus();
}
