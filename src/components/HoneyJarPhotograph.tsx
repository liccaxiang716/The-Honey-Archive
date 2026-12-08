import type { HoneySpecimen } from "../data/honeySpecimens";
import { HONEY_JAR_PHOTOS } from "../data/honeyJarPhotos";

export function HoneyJarPhotograph({ specimen }: { specimen: HoneySpecimen }) {
  const photo = HONEY_JAR_PHOTOS.find((item) => item.specimenId === specimen.id);
  if (!photo) return null;

  return (
    <figure
      aria-label={`${specimen.name} jar photograph`}
      data-honey-id={photo.specimenId}
      className="rounded-3xl border border-ink-900/12 bg-cream-50 p-4 shadow-sm"
    >
      <div className="flex aspect-square max-h-72 items-center justify-center overflow-hidden rounded-2xl border border-ink-900/10 bg-white">
        <img
          key={photo.id}
          src={photo.imageUrl}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>
      <figcaption className="mt-3">
        <p className="text-sm leading-relaxed text-ink-700">{photo.caption}</p>
        <p className="mt-2 text-xs leading-relaxed text-sage-800">
          <a
            href={photo.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-3"
          >
            Photo: {photo.credit}
          </a>
          {photo.license && (
            <>
              {" · "}
              <a
                href={photo.license.url}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-3"
              >
                {photo.license.label}
              </a>
            </>
          )}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-ink-600">{photo.fileNote}</p>
      </figcaption>
    </figure>
  );
}
