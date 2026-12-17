import Image from "next/image";

// Shows part of a larger image, using the image-fill crop Figma reports
// (left/top/width/height as % of the frame).

export type Crop = { left: string; top: string; width: string; height: string };

type CroppedImageProps = {
  src: string;
  alt: string;
  crop: Crop;
  /** Rendered width hint for the image optimizer. */
  sizes: string;
  className?: string;
};

export default function CroppedImage({ src, alt, crop, sizes, className = "" }: CroppedImageProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute" style={crop}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-fill" />
      </div>
    </div>
  );
}
