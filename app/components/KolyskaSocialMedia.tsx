import Image from "next/image";
import SectionTitle from "./SectionTitle";

// Figma: "Group 2239" (193:640) — social media mockups with captions.

const posts = [
  { src: "/images/kolyska-social-character-post.png", caption: "Character post", width: 358, height: 738 },
  { src: "/images/kolyska-social-profile.png", caption: "Profile", width: 360, height: 741 },
  { src: "/images/kolyska-social-mood-post.png", caption: "Mood post", width: 360, height: 741 },
];

export default function KolyskaSocialMedia() {
  return (
    <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 pb-[120px] leading-[normal] text-ink">
      <SectionTitle barWidth={371}>Social media</SectionTitle>
      <div className="flex flex-col gap-8 px-6 lg:px-[120px]">
        <p className="max-w-[792px] text-[16px]">
          Every post introduces a toy or a pair of friends, and the feed mixes character posts, the
          making process and real childhood moments. Highlights help parents find what they need:
          the story, the toys, the process and happy homes.
        </p>
        <ul className="flex flex-col items-center gap-12 md:flex-row md:items-start md:gap-[61px]">
          {posts.map(({ src, caption, width, height }) => (
            <li key={src} className="flex w-full max-w-[360px] flex-col items-center gap-6 md:w-auto md:flex-1">
              <Image
                src={src}
                alt={`Instagram ${caption.toLowerCase()} mockup`}
                width={width}
                height={height}
                sizes="(min-width: 768px) 360px, 90vw"
                className="h-auto w-full"
              />
              <p className="font-serif text-[32px] text-black italic">{caption}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
