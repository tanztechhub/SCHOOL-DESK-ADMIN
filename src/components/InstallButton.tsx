import { useEffect, useState } from "react";
import { Icon } from "./Icon";
// "Install app": Chrome and Edge (desktop and Android) offer installation through the
// beforeinstallprompt event, which can fire before React renders, so it is caught here at load.
type InstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};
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
// iPhone and iPad have no install prompt; Safari installs through Share > Add to Home Screen.
const apple = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
export function InstallButton({ className = "" }: { className?: string }) {
  const [, rerender] = useState(0);
  useEffect(() => {
    const l = () => rerender((n) => n + 1);
    listeners.add(l);
    return () => void listeners.delete(l);
  }, []);
  if (installed()) return null;
  if (offer)
    return (
      <button
        type="button"
        className={"install-button " + className}
        onClick={async () => {
          // An offer can be shown once; if it is dismissed the browser makes a new one later.
          const prompt = offer;
          offer = null;
          changed();
          await prompt?.prompt();
        }}
      >
        <Icon name="download" size={16} /> Install app
      </button>
    );
  if (apple())
    return <p className={"install-hint " + className}>To install: tap Share, then Add to Home Screen.</p>;
  return null;
}
