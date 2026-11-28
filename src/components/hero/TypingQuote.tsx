import { profile } from '../../data/profile'
import { useTypewriter } from '../../hooks/useTypewriter'
import { loaderEnabled } from '../../lib/loader'

export function TypingQuote() {
  // When the loader plays first, wait for it to slide away before typing.
  const typed = useTypewriter(profile.quote, loaderEnabled ? 1800 : 800)

  // The full quote is rendered invisibly in the same grid cell so typing never shifts the layout.
  return (
    <p className="grid font-display text-base italic text-accent sm:text-lg">
      <span className="sr-only">{profile.quote}</span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        “{profile.quote}”
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        “{typed}
        {typed.length === profile.quote.length ? '”' : <span className="caret" />}
      </span>
    </p>
  )
}
