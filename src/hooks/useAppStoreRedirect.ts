"use client";

import { handleAppStoreRedirect } from "@/utils/appStoreRedirect";

/**
 * Returns a click handler that redirects the user to the correct app store.
 * Usage: <button onClick={useAppStoreRedirect()}>Download now</button>
 * 
 * This hook uses the shared appStoreRedirect utility for consistency.
 */
export default function useAppStoreRedirect() {
  return handleAppStoreRedirect;
}
