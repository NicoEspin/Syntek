"use client";

import { useEffect } from "react";
import { WHATSAPP_PHONE } from "@/lib/business";

export function trackContactEvent(event) {
  window.dataLayer ??= [];
  window.dataLayer.push({
    event,
    page_path: window.location.pathname,
    locale: document.documentElement.lang,
  });
}

export default function ContactAnalytics() {
  useEffect(() => {
    function trackWhatsApp(event) {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;

      const link = event.target.closest("a[href]");
      if (link?.origin === "https://wa.me" && link.pathname === `/${WHATSAPP_PHONE}`) {
        trackContactEvent("whatsapp_click");
      }
    }

    document.addEventListener("click", trackWhatsApp);
    return () => document.removeEventListener("click", trackWhatsApp);
  }, []);

  return null;
}
