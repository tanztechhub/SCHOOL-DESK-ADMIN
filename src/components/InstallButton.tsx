import { useEffect, useState } from "react";
import { Icon } from "./Icon";
// Floating "Install app" button, bottom-right on every page until the app is installed.
// Chrome and Edge (desktop and Android) offer installation through beforeinstallprompt, which
// can fire before React renders, so it is caught here at load. iPhone/iPad get a short tip instead.
type InstallPrompt = Event & { prompt: () => Promise<void> };
let offer: InstallPrompt | null = null;
const listeners = new Set<() => void>();
const changed = () => listeners.forEach((l) => l());
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  offer = e as InstallPrompt;
  changed();
});
window.addEventListener("appinstalled", () => {
  offer = null;
  changed();
});
const installed = () =>
  matchMedia("(display-mode: standalone)").matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;
const apple = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
// A dismissal hides the button on this browser for two weeks.
const DISMISS_KEY = "scholar:install-dismissed",
  DISMISS_MS = 14 * 24 * 60 * 60 * 1000;
function dismissedRecently() {
  try {
    return Date.now() - Number(localStorage.getItem(DISMISS_KEY) ?? 0) < DISMISS_MS;
  } catch {
    return false;
  }
}
export function InstallButton() {
  const [, rerender] = useState(0),
    [hidden, setHidden] = useState(dismissedRecently),
    [tip, setTip] = useState(false);
  useEffect(() => {
    const l = () => rerender((n) => n + 1);
    listeners.add(l);
    return () => void listeners.delete(l);
  }, []);
  if (hidden || installed() || (!offer && !apple())) return null;
  function dismiss() {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {}
    setHidden(true);
  }
  return (
    <div className="install-fab" role="region" aria-label="Install app">
      {tip && (
        <p className="install-tip" role="status">
          To install: tap Share, then Add to Home Screen.
        </p>
      )}
      <button
        type="button"
        className="install-fab-button"
        aria-label="Install app"
        title="Install app"
        onClick={async () => {
          if (!offer) return setTip((t) => !t);
          // An offer can be shown once; if it is dismissed the browser makes a new one later.
          const prompt = offer;
          offer = null;
          changed();
          await prompt.prompt();
        }}
      >
        <Icon name="download" size={22} />
      </button>
      <button type="button" className="install-fab-close" aria-label="Dismiss install button" title="Dismiss" onClick={dismiss}>
        ×
      </button>
    </div>
  );
}
