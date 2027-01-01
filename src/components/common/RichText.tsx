import SmartLink from "./SmartLink";

/** Plain text in which links are written as [label](address). */
const RichText = ({ text }: { text: string }) =>
  text.split(/(\[[^[\]]+\]\([^()\s]+\))/).map((part, index) => {
    const link = /^\[([^[\]]+)\]\(([^()\s]+)\)$/.exec(part);
    return link ? (
      <SmartLink key={index} href={link[2]}>
        {link[1]}
      </SmartLink>
    ) : (
      part
    );
  });

export default RichText;
