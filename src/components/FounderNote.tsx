import type { PhotoAsset } from '../types/content'
import { Photo } from './ui/Photo'

const portrait: PhotoAsset = {
  src: '/images/founder.webp',
  alt: 'Adil Alizada, founder of Leakproof',
  width: 792,
  height: 792,
  position: '50% 50%',
}

export function FounderNote() {
  return (
    <section className="section" aria-labelledby="founder-heading">
      <div className="container">
        <div className="founder">
          <Photo photo={portrait} sizes="(max-width: 800px) 360px, 40vw" className="founder__portrait" />
          <div data-reveal="rise" data-reveal-delay="100">
            <h2 id="founder-heading">Adil Alizada</h2>
            <p className="founder__role">Founder, Leakproof</p>
            <p className="founder__bio">
              Leakproof is young, but I've been building websites for nearly a decade. I started freelancing in 8th grade,
              interned during university and then worked full-time in the industry. Along the way I learned to write clean,
              documented code that's easy to navigate, design websites people remember, and maintain sites that are already live.
            </p>
          </div>
        </div>

        <blockquote className="founder-quote" data-reveal="fade">
          <span className="quote-mark" aria-hidden="true">“</span>
          <p>
            My philosophy for life is that <span className="founder-quote__truth">truth is always the right answer.</span> If I
            find myself in a situation where lying is the better option, I know I've made a mistake somewhere. We are committed
            to building Leakproof following this ideology.
          </p>
        </blockquote>
      </div>
    </section>
  )
}
