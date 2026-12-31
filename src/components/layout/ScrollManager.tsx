import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * On navigation, scrolls to the #anchor (or the top) and moves keyboard focus
 * there. Links that pass `state={{ keepScroll: true }}` are left alone.
 */
const ScrollManager = () => {
  const { pathname, hash, key, state } = useLocation();
  const isFirstRender = useRef(true);
  const lastPath = useRef(pathname);

  useEffect(() => {
    const firstRender = isFirstRender.current;
    const pathChanged = lastPath.current !== pathname;
    isFirstRender.current = false;
    lastPath.current = pathname;
    if (state?.keepScroll) return;

    const anchor = hash
      ? document.getElementById(decodeURIComponent(hash.slice(1)))
      : null;
    if (anchor) {
      anchor.scrollIntoView({
        behavior: firstRender || pathChanged ? "instant" : undefined,
      });
    } else if (!firstRender) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    if (!firstRender) {
      const target = anchor ?? document.getElementById("main");
      if (target && !target.hasAttribute("tabindex")) target.tabIndex = -1;
      target?.focus({ preventScroll: true });
    }
  }, [pathname, hash, key, state]);

  return null;
};

export default ScrollManager;
