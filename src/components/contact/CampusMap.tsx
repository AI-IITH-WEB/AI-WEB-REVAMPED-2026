import { useState } from "react";
import SmartLink from "@/components/common/SmartLink";
import { contact } from "@/data/site";

/** Google Maps loads only on request, so the page works without it. */
const CampusMap = () => {
  const [showMap, setShowMap] = useState(false);

  return (
    <>
      {showMap ? (
        <iframe
          src={contact.mapEmbedUrl}
          title="Map showing IIT Hyderabad in Kandi, Sangareddy"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-96 w-full rounded border border-line"
        />
      ) : (
        <div className="flex h-64 flex-col items-center justify-center gap-4 rounded border border-line bg-surface px-6 text-center">
          <p>The interactive map is provided by Google.</p>
          <button
            type="button"
            className="button"
            onClick={() => setShowMap(true)}
          >
            Show map
          </button>
        </div>
      )}
      <p className="mt-4">
        <SmartLink href={contact.mapUrl}>Open in Google Maps</SmartLink>
      </p>
    </>
  );
};

export default CampusMap;
