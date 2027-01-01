import RichText from "@/components/common/RichText";
import type { ContentBlock, ContentImage } from "@/types/content";
import { publicUrl } from "@/utils/links";

/** Tallest a picture may be, in pixels. */
const MAX_HEIGHT = 512;

const Picture = ({
  image,
  className,
  width,
}: {
  image: ContentImage;
  className: string;
  /** Known before loading, so that the text below does not move. */
  width?: number;
}) => (
  <img
    src={publicUrl(image.src)}
    alt={image.alt}
    width={image.width}
    height={image.height}
    loading="lazy"
    style={width ? { width } : undefined}
    className={className}
  />
);

const Block = ({ block }: { block: ContentBlock }) => {
  switch (block.type) {
    case "h2":
      return <h2 className="pt-6 first:pt-0">{block.text}</h2>;
    case "h3":
      return <h3 className="pt-3">{block.text}</h3>;
    case "h4":
      return <h4 className="pt-1">{block.text}</h4>;
    case "text":
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul className="prose-list">
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "facts":
      return (
        <dl className="grid gap-x-6 gap-y-2 rounded-md border-l-4 border-amber bg-tint p-5 sm:grid-cols-[auto_1fr]">
          {block.items.map((item) => (
            <div key={item.label} className="sm:contents">
              <dt className="font-semibold text-primary">{item.label}</dt>
              <dd className="text-left">{item.value}</dd>
            </div>
          ))}
        </dl>
      );
    case "image":
      return (
        <Picture
          image={block}
          width={Math.round(
            block.width * Math.min(1, MAX_HEIGHT / block.height),
          )}
          className="h-auto max-w-full rounded-md border border-line"
        />
      );
    case "gallery":
      return (
        <ul className="grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-7">
          {block.images.map((image) => (
            <li
              key={image.src}
              className="rounded-md border border-line bg-surface p-3"
            >
              <Picture image={image} className="mx-auto h-auto w-full" />
            </li>
          ))}
        </ul>
      );
  }
};

const ContentBlocks = ({ blocks }: { blocks: ContentBlock[] }) => (
  <div className="space-y-4 [overflow-wrap:anywhere]">
    {blocks.map((block, index) => (
      <Block key={index} block={block} />
    ))}
  </div>
);

export default ContentBlocks;
