import { useState } from "react";
import { publicUrl } from "@/utils/links";

interface SheetImageProps {
  src?: string;
  alt: string;
  className: string;
}

/** An optional picture from the sheet; nothing is shown if it fails to load. */
const SheetImage = ({ src, alt, className }: SheetImageProps) => {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    <img
      src={publicUrl(src)}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export default SheetImage;
