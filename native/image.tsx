import type { ImgHTMLAttributes } from "react";

// Stands in for next/image in the bundled app, which has no image optimizer.
type Props = ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean; unoptimized?: boolean };

export default function Image(props: Props) {
  const { priority, unoptimized, ...rest } = props;
  void priority;
  void unoptimized;
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...rest} alt={rest.alt ?? ""} />;
}
