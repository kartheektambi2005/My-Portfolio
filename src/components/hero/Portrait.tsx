import { profile } from '../../data/profile'

/** Fills whatever width its parent gives it. */
export function Portrait() {
  const { photo } = profile

  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -inset-3 rounded-[2.5rem] bg-accent opacity-30 blur-2xl" />
      <div className="relative rounded-[1.5rem] bg-gradient-to-br from-accent via-line to-accent p-[2px] md:rounded-[2rem]">
        <img
          src={photo.large}
          srcSet={`${photo.small} 360w, ${photo.large} 640w`}
          sizes="(min-width: 768px) 160px, 112px"
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          fetchPriority="high"
          decoding="async"
          className="aspect-[4/5] w-full rounded-[calc(1.5rem-2px)] object-cover md:rounded-[calc(2rem-2px)]"
        />
      </div>
    </div>
  )
}
