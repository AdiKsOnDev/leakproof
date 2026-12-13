import { Check } from 'lucide-react'

function Conversation() {
  return (
    <div className="step-visual step-visual--chat">
      <span className="step-visual__bubble"><i /><i /></span>
      <span className="step-visual__bubble step-visual__bubble--ours"><i /><i /></span>
    </div>
  )
}

function Mockups() {
  return (
    <div className="step-visual step-visual--mockups">
      {[0, 1, 2].map((index) => (
        <span className={index === 1 ? 'step-visual__mock step-visual__mock--picked' : 'step-visual__mock'} key={index}>
          <i /><i /><i />
          {index === 1 && <b><Check /></b>}
        </span>
      ))}
    </div>
  )
}

function Refine() {
  return (
    <div className="step-visual step-visual--refine">
      <span className="step-visual__page">
        <span className="step-visual__selected"><i /></span>
        <i /><i />
      </span>
      <span className="step-visual__pin">!</span>
    </div>
  )
}

function Launch() {
  return (
    <div className="step-visual step-visual--launch">
      <span className="step-visual__status"><i />Live</span>{' '}
      <span className="step-visual__url">yourbusiness.com</span>
    </div>
  )
}

function Upkeep() {
  return (
    <div className="step-visual step-visual--upkeep">
      {['Updates', 'Backups', 'Fixes'].map((task) => <span key={task}><b><Check /></b>{task}</span>)}
    </div>
  )
}

// One per process step, in the same order as processSteps
export const stepVisuals = [Conversation, Mockups, Refine, Launch, Upkeep]
