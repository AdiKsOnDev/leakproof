/** An abstract page in Leakproof colours, standing in for the site the editor is building */
export function SitePreview() {
  return (
    <div className="site-preview">
      <div className="site-preview__bar">
        <span className="site-preview__dots"><i /><i /><i /></span>
        <span className="site-preview__url">localhost:5173</span>
      </div>
      <div className="site-preview__page">
        <div className="site-preview__nav">
          <span className="site-preview__logo" />
          <span className="site-preview__links"><i /><i /><i /></span>
          <span className="site-preview__pill" />
        </div>
        <div className="site-preview__hero">
          <div className="site-preview__copy">
            <span className="site-preview__headline" />
            <span className="site-preview__headline site-preview__headline--accent" />
            <span className="site-preview__line" />
            <span className="site-preview__line site-preview__line--short" />
            <span className="site-preview__actions">
              <span className="site-preview__book">Book</span>
              <span className="site-preview__ghost" />
            </span>
          </div>
          <svg className="site-preview__art" viewBox="0 0 160 120" aria-hidden="true">
            <rect width="160" height="120" rx="10" className="site-preview__sky" />
            <path className="site-preview__stone" d="M18 54h124v52h-26V82a18 18 0 0 0-36 0v24H66V82a18 18 0 0 0-36 0v24H18Z" />
            <rect className="site-preview__water" x="18" y="46" width="124" height="10" />
            <path className="site-preview__ripple" d="M34 51h14M74 51h14M114 51h14" />
          </svg>
        </div>
        <div className="site-preview__cards"><i /><i /><i /></div>
      </div>
    </div>
  )
}
