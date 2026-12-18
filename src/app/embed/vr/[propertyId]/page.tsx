"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import VR360Player from "@/components/VR360Player";

type RN = { postMessage: (s: string) => void };
const rn = () => (window as unknown as { ReactNativeWebView?: RN }).ReactNativeWebView;

// Player-only page loaded by the Android app's WebView. Not linked from the site.
export default function EmbedVR() {
  const { propertyId } = useParams<{ propertyId: string }>();
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/vr/${propertyId}`, { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => (d.signedUrl ? setUrl(d.signedUrl) : Promise.reject(404)))
      .catch(() => rn()?.postMessage(JSON.stringify({ type: "vr-unavailable" })));
  }, [propertyId]);

  // The player posts vr-error / vr-activity up to its parent window. Forward them to the app.
  useEffect(() => {
    function onMsg(e: MessageEvent) {
      const t = e.data?.type;
      if (typeof t === "string" && t.startsWith("vr-")) rn()?.postMessage(JSON.stringify({ type: t }));
    }
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);

  // Fixed full-screen layer covers the site header, footer and cookie banner from the root layout.
  return (
    <div className="fixed inset-0 bg-black" style={{ zIndex: 2147483647 }}>
      {url && <VR360Player videoUrl={url} className="h-full w-full" />}
    </div>
  );
}
