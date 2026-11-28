// Cover photo of an event. Remote URLs are shown unoptimized since their host is not configured.
import Image, { type StaticImageData } from "next/image";

export function EventPhotos({ photos, title }: { photos: (StaticImageData | string)[]; title: string }) {
  const [cover] = photos;
  if (!cover) return null;

  return (
    <div className="relative h-64 overflow-hidden rounded-2xl bg-gray-100 md:h-80">
      <Image
        src={cover}
        alt={title}
        fill
        priority
        unoptimized={typeof cover === "string"}
        className="object-cover"
        sizes="(min-width: 1024px) 700px, 100vw"
      />
    </div>
  );
}
