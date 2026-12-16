// Cover photo of an event. Photos on other hosts are shown as they are, without resizing.
import Image, { type StaticImageData } from "next/image";
import { ViewTransition } from "react";

type EventPhotosProps = { eventId: string; photos: (StaticImageData | string)[]; title: string };

export function EventPhotos({ eventId, photos, title }: EventPhotosProps) {
  const [cover] = photos;
  if (!cover) return null;

  return (
    <ViewTransition name={`event-${eventId}`} share="morph" default="none">
      <div className="relative h-72 overflow-hidden rounded-3xl bg-moss md:h-[460px]">
        <Image
          src={cover}
          alt={title}
          fill
          priority
          unoptimized={typeof cover === "string" && cover.startsWith("http")}
          className="object-cover"
          sizes="(min-width: 1280px) 1216px, 100vw"
        />
      </div>
    </ViewTransition>
  );
}
