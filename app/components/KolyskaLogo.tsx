import Image from "next/image";

// Intrinsic size of the Figma asset (node 193:134 "Group 80").
const LOGO_WIDTH = 260;
const LOGO_HEIGHT = 177;

type KolyskaLogoProps = {
  /** Rendered width in px; height follows the logo's aspect ratio. */
  width?: number;
  className?: string;
  priority?: boolean;
};

export default function KolyskaLogo({
  width = LOGO_WIDTH,
  className,
  priority = false,
}: KolyskaLogoProps) {
  const height = Math.round((width * LOGO_HEIGHT) / LOGO_WIDTH);

  return (
    <Image
      src="/images/kolyska-logo.svg"
      alt="Kolyska — made for gentle childhoods"
      width={width}
      height={height}
      priority={priority}
      className={className}
    />
  );
}
