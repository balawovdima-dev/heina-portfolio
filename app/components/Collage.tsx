import Image from "next/image";
import type { CSSProperties } from "react";
import type { Crop } from "./CroppedImage";

// Free-form image collage: on md+ each image sits at its exact Figma position,
// expressed as % of the collage frame so the layout scales with the width.
// Below md the images stack in a single column at their own aspect ratio.

export type CollageItem = {
  src: string;
  alt: string;
  /** Position and size in Figma px, relative to the collage frame. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Figma image-fill crop; without it the image covers its box. */
  crop?: Crop;
};

type CollageProps = {
  /** Size of the collage frame in Figma px. */
  width: number;
  height: number;
  items: CollageItem[];
};

const pct = (value: number, total: number) => `${(value / total) * 100}%`;

export default function Collage({ width, height, items }: CollageProps) {
  return (
    <div
      className="flex flex-col gap-4 md:relative md:block md:aspect-(--ar)"
      style={{ "--ar": `${width} / ${height}` } as CSSProperties}
    >
      {items.map(({ src, alt, x, y, w, h, crop }) => {
        // A cropped image renders wider than its box.
        const rw = Math.round(crop ? (w * parseFloat(crop.width)) / 100 : w);
        const sizes = `(min-width: 1440px) ${rw}px, (min-width: 768px) ${Math.round((rw / 1440) * 100)}vw, ${Math.round((rw / w) * 100)}vw`;
        return (
          <div
            key={`${src}@${x},${y}`}
            className="relative aspect-(--iar) w-full overflow-hidden md:absolute md:top-(--y) md:left-(--x) md:h-(--h) md:w-(--w) md:aspect-auto"
            style={
              {
                "--iar": `${w} / ${h}`,
                "--x": pct(x, width),
                "--y": pct(y, height),
                "--w": pct(w, width),
                "--h": pct(h, height),
              } as CSSProperties
            }
          >
            {crop ? (
              <div className="absolute" style={crop}>
                <Image src={src} alt={alt} fill sizes={sizes} className="object-fill" />
              </div>
            ) : (
              <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
            )}
          </div>
        );
      })}
    </div>
  );
}
