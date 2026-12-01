"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";

import {
  COOKIE_CONSENT_EVENT,
  readCookiePreferences,
  type CookiePreferences,
} from "@/lib/cookieConsent";

const LiveChat = dynamic(() => import("./LiveChat"), { ssr: false });
const JivoChat = dynamic(() => import("./JivoChat"), { ssr: false });

type DeferredMarketLiveChatProps =
  | { provider: "connexease" }
  | { provider: "jivo"; widgetId: string };

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number },
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export default function DeferredMarketLiveChat(
  props: DeferredMarketLiveChatProps,
) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const hasFunctionalConsent = useSyncExternalStore(
    (onStoreChange) => {
      const handleConsentChange = (event: Event) => {
        const preferences = (event as CustomEvent<CookiePreferences>).detail;

        if (!preferences.functional) {
          setShouldLoad(false);
        }

        onStoreChange();
      };

      window.addEventListener(COOKIE_CONSENT_EVENT, handleConsentChange);
      return () =>
        window.removeEventListener(
          COOKIE_CONSENT_EVENT,
          handleConsentChange,
        );
    },
    () => readCookiePreferences()?.functional ?? false,
    () => false,
  );

  useEffect(() => {
    if (!hasFunctionalConsent) return;

    const idleWindow = window as IdleWindow;
    let idleHandle: number | undefined;
    let fallbackHandle: number | undefined;
    let cancelled = false;

    const loadChat = () => {
      if (!cancelled) setShouldLoad(true);
    };

    const scheduleWhenIdle = () => {
      if (idleWindow.requestIdleCallback) {
        idleHandle = idleWindow.requestIdleCallback(loadChat, {
          timeout: 2_000,
        });
        return;
      }

      fallbackHandle = window.setTimeout(loadChat, 0);
    };

    if (document.readyState === "complete") {
      scheduleWhenIdle();
    } else {
      window.addEventListener("load", scheduleWhenIdle, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", scheduleWhenIdle);

      if (idleHandle !== undefined) {
        idleWindow.cancelIdleCallback?.(idleHandle);
      }

      if (fallbackHandle !== undefined) {
        window.clearTimeout(fallbackHandle);
      }
    };
  }, [hasFunctionalConsent]);

  if (!hasFunctionalConsent || !shouldLoad) return null;

  return props.provider === "jivo" ? (
    <JivoChat widgetId={props.widgetId} />
  ) : (
    <LiveChat />
  );
}
