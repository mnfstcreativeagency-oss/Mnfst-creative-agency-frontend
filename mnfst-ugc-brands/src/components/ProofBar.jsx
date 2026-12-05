import { proof } from '../../data/content.js'
import Text from './Text.jsx'

export default function ProofBar() {
  return (
    <section className="proof" aria-label="MNFST in numbers">
      <div className="container">
        <ul className="proof__list">
          {proof.map((p, i) => (
            <li key={i} className="proof__item">
              <span className="proof__value"><Text>{p.value}</Text></span>
              <span className="proof__label">{p.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
