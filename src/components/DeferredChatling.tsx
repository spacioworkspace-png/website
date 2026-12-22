"use client";

import { useEffect } from "react";

const CHATLING_ID = "1118293796";

const FIRST_INTERACTION = ["pointerdown", "touchstart", "keydown", "scroll"] as const;

/** Loads Chatling (~350 KB) on the visitor's first scroll, tap or key press, not during page load. */
export function DeferredChatling() {
  useEffect(() => {
    const stop = () => FIRST_INTERACTION.forEach((name) => window.removeEventListener(name, load));

    function load() {
      stop();
      if (document.getElementById("chatling-script")) return;
      window.chtlConfig = { chatbotId: CHATLING_ID };
      const script = document.createElement("script");
      script.id = "chatling-script";
      script.src = "https://chatling.ai/js/embed.js";
      script.async = true;
      script.dataset.id = CHATLING_ID;
      document.body.appendChild(script);
    }

    FIRST_INTERACTION.forEach((name) => window.addEventListener(name, load, { passive: true }));
    return stop;
  }, []);

  return null;
}

declare global {
  interface Window {
    chtlConfig?: { chatbotId: string };
  }
}
