"use client";

import { useEffect, useState } from "react";
import { getConsentPreferences } from "@/components/CookieConsent";

export default function TawkToChat() {
  const [allowed, setAllowed] = useState(false);

  // Check consent on mount and listen for changes
  useEffect(() => {
    const check = () => {
      const prefs = getConsentPreferences();
      setAllowed(!!prefs?.marketing);
    };
    check();

    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      setAllowed(!!detail?.marketing);
    };
    window.addEventListener("cookie-consent-update", handler);
    return () => window.removeEventListener("cookie-consent-update", handler);
  }, []);

  useEffect(() => {
    if (!allowed) return;

    const propertyId = process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID;
    const widgetId = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID;

    if (!propertyId || !widgetId) return;
    if (
      propertyId === "your_property_id_here" ||
      widgetId === "your_widget_id_here"
    )
      return;

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://embed.tawk.to/${propertyId}/${widgetId}`;
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);

      const tawkWidget = document.getElementById("tawk-bubble");
      if (tawkWidget) {
        tawkWidget.remove();
      }
    };
  }, [allowed]);

  return null;
}
