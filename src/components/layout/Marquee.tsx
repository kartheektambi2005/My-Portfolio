import { profile } from '../../data/profile'

const repeats = 6

/** Decorative scrolling quote. Hidden from screen readers because the quote appears elsewhere as real text. */
export function Marquee() {
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-line py-6">
      <div className="marquee-track flex w-max">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {Array.from({ length: repeats }, (_, i) => (
              <span key={i} className="flex items-center font-display text-3xl font-medium sm:text-5xl">
                <span className="px-8">{profile.quote}</span>
                <span className="text-accent">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
