import type { CSSProperties } from 'react'
import { Check, Heart, Star } from 'lucide-react'
import brandMark from '../../../assets/favicon.svg'
import { bookingSlots } from '../../data/stackScene'

const indexStyle = (index: number) => ({ '--i': index }) as CSSProperties

function ChartCard() {
  return (
    <div className="ui-card ui-card--chart">
      <div className="ui-card__row">
        <span className="ui-card__label">Bookings</span>
        <span className="ui-card__pill">+38%</span>
      </div>
      <strong className="ui-card__figure">126</strong>
      <div className="ui-card__chart">
        <svg viewBox="0 0 168 84" preserveAspectRatio="none">
          <path className="ui-card__chart-area" d="M0 70 C18 66 22 46 40 50 S64 64 80 44 104 40 116 30 144 34 168 10 V84 H0Z" />
          <path className="ui-card__chart-line" d="M0 70 C18 66 22 46 40 50 S64 64 80 44 104 40 116 30 144 34 168 10" />
        </svg>
        <span className="ui-card__chart-dot" />
      </div>
    </div>
  )
}

function TourCard() {
  return (
    <div className="ui-card ui-card--tour">
      <div className="ui-card__photo">
        <img src="/images/illustrations/tours.webp" alt="" width="1600" height="800" loading="lazy" />
        <span className="ui-card__heart"><Heart /></span>
      </div>
      <strong className="ui-card__title">Coastal jeep tour</strong>
      <span className="ui-card__meta">3 hours · from €45</span>
      <span className="ui-card__bar" />
      <span className="ui-card__bar ui-card__bar--short" />
    </div>
  )
}

function SlotsCard() {
  return (
    <div className="ui-card ui-card--slots">
      <strong className="ui-card__title">Pick a time</strong>
      <div className="ui-card__days">
        <span>Wed 13</span><span className="ui-card__day--on">Thu 14</span><span>Fri 15</span>
      </div>
      <div className="ui-card__slots">
        {bookingSlots.map((slot, index) => <span style={indexStyle(index)} key={slot}>{slot}</span>)}
      </div>
    </div>
  )
}

function EnquiryCard() {
  return (
    <div className="ui-card ui-card--form">
      <img className="ui-card__brand" src={brandMark} alt="" width="40" height="40" />
      <span className="ui-card__field-label">Name</span>
      <span className="ui-card__field">Maria</span>
      <span className="ui-card__field-label">Email</span>
      <span className="ui-card__field ui-card__field--typing"><span>maria@mail</span></span>
      <span className="ui-card__button">Send enquiry</span>
    </div>
  )
}

function ReviewCard() {
  return (
    <div className="ui-card ui-card--review">
      <div className="ui-card__row">
        <span className="ui-card__avatar">M</span>
        <span className="ui-card__who"><span className="ui-card__bar" /><span className="ui-card__bar ui-card__bar--short" /></span>
        <span className="ui-card__check"><Check /></span>
      </div>
      <span className="ui-card__stars">
        {Array.from({ length: 5 }, (_, index) => <Star style={indexStyle(index)} key={index} />)}
      </span>
      <span className="ui-card__bar" />
      <span className="ui-card__bar" />
      <span className="ui-card__bar ui-card__bar--short" />
    </div>
  )
}

export function ComponentCards() {
  return (
    <div className="ui-cards">
      <ChartCard />
      <TourCard />
      <SlotsCard />
      <EnquiryCard />
      <ReviewCard />
    </div>
  )
}
