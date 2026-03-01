/**
 * App Store Redirect Utility
 * Provides device detection and app store URL generation for download buttons
 */

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=ng.dtunes.app&hl=en-US";
const APPLE_STORE_URL = "https://apps.apple.com/ng/app/dtunes/id1603827120";

type DeviceType = "android" | "ios" | "desktop" | "unknown";

/**
 * Detects the user's device type at runtime
 */
export function detectDevice(): DeviceType {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return "desktop"; // SSR fallback
  }

  const ua = navigator.userAgent || "";
  const platform = (navigator.platform || "").toLowerCase();
  const maxTouch = (navigator as any).maxTouchPoints || 0;

  // Android detection
  if (/android/i.test(ua)) {
    return "android";
  }

  // iOS detection (iPhone, iPad, iPod)
  if (/iPad|iPhone|iPod/.test(ua)) {
    return "ios";
  }

  // iPadOS detection (iPad on iOS 13+ reports as MacIntel)
  if (platform === "macintel" && maxTouch > 1) {
    return "ios";
  }

  // Desktop platforms
  if (/win32|win64|mac|linux|x11/.test(platform)) {
    return "desktop";
  }

  // Unknown - default to desktop
  return "desktop";
}

/**
 * Returns the appropriate app store URL based on device detection
 * Falls back to Google Play Store for desktop/unknown devices
 */
export function getAppStoreUrl(): string {
  const device = detectDevice();
  
  if (device === "ios") {
    return APPLE_STORE_URL;
  }
  
  // Android, desktop, and unknown all go to Play Store
  return PLAY_STORE_URL;
}

/**
 * Click handler for app store redirection
 * Use this for onClick handlers
 */
export function handleAppStoreRedirect(e?: React.MouseEvent): void {
  try {
    if (e && typeof e.preventDefault === "function") {
      e.preventDefault();
    }

    const url = getAppStoreUrl();
    window.location.assign(url);
  } catch (err) {
    // Fallback to Play Store on error
    try {
      window.location.assign(PLAY_STORE_URL);
    } catch {
      // Silent fail
    }
  }
}

