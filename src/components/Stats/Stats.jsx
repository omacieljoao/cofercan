import { getStats } from '../../data/content'
import { useCountUp } from '../../hooks/useCountUp'
import './Stats.css'

const VALUE_PATTERN = /^(\D*)([\d.]+)(\D*)$/

function formatNumber(number) {
  return number.toLocaleString('pt-BR')
}

function StatValue({ value }) {
  const match = VALUE_PATTERN.exec(value)
  const target = match ? parseInt(match[2].replace(/\./g, ''), 10) : 0
  const [ref, current] = useCountUp(target)

  if (!match) {
    return <strong className="stats__value">{value}</strong>
  }

  return (
    <strong className="stats__value" ref={ref} aria-label={value}>
      <span aria-hidden="true">
        {match[1]}
        {formatNumber(current)}
        {match[3]}
      </span>
    </strong>
  )
}

function Stats() {
  const stats = getStats()

  return (
    <ul className="stats">
      {stats.map((stat, index) => (
        <li className="stats__card" key={stat.label}>
          <StatValue value={stat.value} />
          <span className="stats__label">{stat.label}</span>
          <span className="stats__index" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default Stats
