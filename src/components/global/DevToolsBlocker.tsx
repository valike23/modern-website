"use client";

import { useEffect } from "react";

const DevToolsBlocker = () => {
  useEffect(() => {
    // Disable keyboard shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      // Disable Ctrl+Shift+I (Windows/Linux) or Cmd+Option+I (Mac)
      if (
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        (e.key === "I" || e.key === "i" || e.keyCode === 73)
      ) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Disable Ctrl+Shift+J (Windows/Linux) or Cmd+Option+J (Mac)
      if (
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        (e.key === "J" || e.key === "j" || e.keyCode === 74)
      ) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Disable Ctrl+Shift+C (Windows/Linux) or Cmd+Option+C (Mac)
      if (
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        (e.key === "C" || e.key === "c" || e.keyCode === 67)
      ) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Disable F12
      if (e.key === "F12" || e.keyCode === 123) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Disable Ctrl+U (View source)
      if (
        (e.ctrlKey || e.metaKey) &&
        (e.key === "U" || e.key === "u" || e.keyCode === 85)
      ) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Disable Ctrl+S (Save page)
      if (
        (e.ctrlKey || e.metaKey) &&
        (e.key === "S" || e.key === "s" || e.keyCode === 83)
      ) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Disable Ctrl+P (Print)
      if (
        (e.ctrlKey || e.metaKey) &&
        (e.key === "P" || e.key === "p" || e.keyCode === 80)
      ) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Disable Ctrl+Shift+K (Firefox console)
      if (
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        (e.key === "K" || e.key === "k" || e.keyCode === 75)
      ) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    };

    // Disable right-click context menu
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    // Disable text selection
    const handleSelectStart = (e: Event) => {
      e.preventDefault();
      return false;
    };

    // Detect DevTools opening by checking window dimensions
    const detectDevTools = () => {
      const threshold = 160;
      const widthThreshold = window.outerWidth - window.innerWidth > threshold;
      const heightThreshold = window.outerHeight - window.innerHeight > threshold;

      if (widthThreshold || heightThreshold) {
        // Clear console to prevent inspection
        console.clear();
        console.log(
          "%cAccess Denied",
          "font-size: 50px; font-weight: bold; color: red;"
        );
        console.log("%cDeveloper tools are disabled on this site.", "font-size: 20px;");
      }
    };

    // Console detection
    let devtools = false;
    const element = new Image();
    Object.defineProperty(element, "id", {
      get: function () {
        devtools = true;
        detectDevTools();
      },
    });

    const checkDevTools = setInterval(() => {
      devtools = false;
      console.log(element);
      console.clear();
      if (devtools) {
        detectDevTools();
      }
      // Also check window dimensions periodically
      detectDevTools();
    }, 1000);

    // Add event listeners
    document.addEventListener("keydown", handleKeyDown, true);
    document.addEventListener("contextmenu", handleContextMenu, true);
    document.addEventListener("selectstart", handleSelectStart, true);
    window.addEventListener("resize", detectDevTools);

    // Prevent dragging
    document.addEventListener("dragstart", (e) => {
      e.preventDefault();
      return false;
    });

    // Cleanup
    return () => {
      clearInterval(checkDevTools);
      document.removeEventListener("keydown", handleKeyDown, true);
      document.removeEventListener("contextmenu", handleContextMenu, true);
      document.removeEventListener("selectstart", handleSelectStart, true);
      window.removeEventListener("resize", detectDevTools);
    };
  }, []);

  return null;
};

export default DevToolsBlocker;

