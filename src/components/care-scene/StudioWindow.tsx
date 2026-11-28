import { studioTours } from '../../data/careScene'

const tourPhoto = '/images/illustrations/tours.webp'

export function StudioWindow() {
  return (
    <div className="ui-window studio">
      <div className="studio__bar">
        <span className="studio__mark">T</span>
        <strong>Tour site</strong>
        <span className="studio__tab studio__tab--active">Content</span>
        <span className="studio__tab">Media</span>
        <span className="studio__saved">Edited just now</span>
        <span className="studio__publish">Publish</span>
      </div>

      <div className="studio__body">
        <ul className="studio__list">
          <li className="studio__list-title">Tours</li>
          {studioTours.map(({ name, price, active }) => (
            <li className={active ? 'studio__item studio__item--active' : 'studio__item'} key={name}>
              <span className="studio__thumb">{active && <img src={tourPhoto} alt="" width="1600" height="800" loading="lazy" />}</span>
              <span><span className="studio__item-name">{name}</span><span className="studio__item-price">{price}</span></span>
            </li>
          ))}
        </ul>

        <div className="studio__doc">
          <span className="studio__crumb">Tours / Coastal jeep tour</span>
          <span className="studio__label">Title</span>
          <span className="studio__field studio__field--focus">Coastal jeep tour</span>
          <div className="studio__pair">
            <span><span className="studio__label">Price</span><span className="studio__field studio__field--typing"><span>€45</span></span></span>
            <span><span className="studio__label">Duration</span><span className="studio__field">3 hours</span></span>
          </div>
          <span className="studio__label">Cover image</span>
          <span className="studio__image"><img src={tourPhoto} alt="" width="1600" height="800" loading="lazy" /></span>
        </div>
      </div>
    </div>
  )
}
