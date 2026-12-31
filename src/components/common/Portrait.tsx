import { useState } from "react";
import { publicUrl } from "@/utils/links";

interface PortraitProps {
  /** Path from the `public` folder. */
  src: string;
  name: string;
  className?: string;
}

/** Portrait photo that falls back to initials if the image is unavailable. */
const Portrait = ({ src, name, className = "" }: PortraitProps) => {
  const [failed, setFailed] = useState(false);
  const frame = `aspect-[46/51] w-full rounded bg-tint object-cover ${className}`;

  if (failed) {
    const initials = name
      .split(/\s+/)
      .map((word) => word[0])
      .slice(0, 2)
      .join("");
    return (
      <div
        role="img"
        aria-label={`Photo of ${name} is unavailable`}
        className={`${frame} flex items-center justify-center font-serif text-4xl text-primary`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={publicUrl(src)}
      alt={`Portrait of ${name}`}
      width="368"
      height="408"
      loading="lazy"
      onError={() => setFailed(true)}
      className={frame}
    />
  );
};

export default Portrait;
