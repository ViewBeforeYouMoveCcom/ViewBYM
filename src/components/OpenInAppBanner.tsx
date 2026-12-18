"use client";

const PKG = "com.vbym.tours";
const SITE = "https://viewbeforeyoumove.com";

export function isAndroid() {
  return typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent);
}

// `show` must be false on the first render: the server can't know the device,
// so showing it straight away would cause a hydration mismatch on Android.
export default function OpenInAppBanner({ propertyId, show }: { propertyId: string; show: boolean }) {
  if (!show || !isAndroid()) return null;

  const tourLink = `${SITE}/open/property/${propertyId}`;
  const playUrl =
    `https://play.google.com/store/apps/details?id=${PKG}` +
    `&referrer=${encodeURIComponent(tourLink)}`;
  // Chrome on Android: opens the app if installed, otherwise goes to the Play Store.
  const href =
    `intent://viewbeforeyoumove.com/open/property/${propertyId}` +
    `#Intent;scheme=https;package=${PKG};` +
    `S.browser_fallback_url=${encodeURIComponent(playUrl)};end`;

  return (
    <a
      href={href}
      className="flex h-11 w-full items-center justify-center rounded-[10px] bg-[#08519A] px-4 text-sm font-semibold !text-white"
    >
      Having trouble? Open in the VBYM app
    </a>
  );
}
