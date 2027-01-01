import { useState } from "react";
import { publicUrl } from "@/utils/links";

interface PortraitProps {
  /** Path from the `public` folder. */
  src: string;
  name: string;
  className?: string;
}

/** Framed portrait that falls back to initials if the photo is unavailable. */
const Portrait = ({ src, name, className = "" }: PortraitProps) => {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

  return (
    <div className={`portrait-frame ${className}`}>
      <div className="portrait-window">
        {failed ? (
          <div
            role="img"
            aria-label={`Photo of ${name} is unavailable`}
            className="flex h-full items-center justify-center font-serif text-4xl text-primary"
          >
            {initials}
          </div>
        ) : (
          <img
            src={publicUrl(src)}
            alt={`Portrait of ${name}`}
            width="368"
            height="408"
            loading="lazy"
            onError={() => setFailed(true)}
            className="portrait-photo"
          />
        )}
      </div>
    </div>
  );
};

export default Portrait;
