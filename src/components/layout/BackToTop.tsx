import { useEffect, useState } from "react";
import { ArrowUpIcon } from "@/components/common/Icons";

/** Appears once the visitor has scrolled down. */
const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 300);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => {
        window.scrollTo({ top: 0 });
        // The button is about to disappear, so focus moves with the page.
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className="fixed bottom-5 right-5 z-10 flex min-h-11 items-center gap-2 rounded-full border-2 border-primary bg-amber px-4 font-semibold text-primary-dark shadow-lg hover:bg-amber-light"
    >
      <ArrowUpIcon />
      Back to top
    </button>
  );
};

export default BackToTop;
