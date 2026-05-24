import React, { useEffect, useRef } from 'react'
import './Card.css'

const RANK_STYLES = {
  Marshall: 'rank-marshall',
  Knight:   'rank-knight',
  Unknown:  'rank-unknown',
}

const StatBar = ({ label, value, colorClass }) => (
  <div className="sl-stat-row">
    <span className="sl-stat-label">{label}</span>
    <div className="sl-stat-bar-track">
      <div
        className={`sl-stat-bar-fill ${colorClass}`}
        style={{ width: `${value}%` }}
      />
    </div>
    <span className="sl-stat-val">{value}</span>
  </div>
)

const Card = ({
  image,
  name       = '???',
  rank       = 'Unknown',
  title      = 'Unawakened',
  classTag   = 'Unknown',
  cardNumber = '???',
  stats      = null,
  manaInfinite = false,
}) => {
  const cardRef = useRef(null)

  /* 3-D tilt on mouse move */
  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const handleMove = (e) => {
      const { left, top, width, height } = card.getBoundingClientRect()
      const x = (e.clientX - left) / width  - 0.5   // -0.5 → 0.5
      const y = (e.clientY - top)  / height - 0.5
      card.style.transform = `
        translateY(-12px) scale(1.03)
        rotateX(${(-y * 10).toFixed(2)}deg)
        rotateY(${( x * 10).toFixed(2)}deg)
      `
    }

    const handleLeave = () => {
      card.style.transform = ''
    }

    card.addEventListener('mousemove', handleMove)
    card.addEventListener('mouseleave', handleLeave)
    return () => {
      card.removeEventListener('mousemove', handleMove)
      card.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  const isEmpty = !image

  return (
    <div className={`sl-card ${isEmpty ? 'sl-empty-card' : ''}`} ref={cardRef}>

      {/* Background image */}
      <div
        className="sl-card-bg"
        style={image ? { backgroundImage: `url(${image})` } : {}}
      />

      {/* Overlays */}
      <div className="sl-card-overlay" />
      <div className="sl-card-shimmer" />
      <div className="sl-card-border" />

      {/* Top-left: card number */}
      <span className="sl-card-number">#{cardNumber}</span>

      {/* Top-right: rank badge */}
      <span className={`sl-rank-badge ${RANK_STYLES[rank] ?? 'rank-unknown'}`}>
        {rank}
      </span>

      {isEmpty ? (
        /* Empty state */
        <>
          <div className="sl-empty-icon">✦</div>
          <div className="sl-empty-text">Unknown Shadow</div>
        </>
      ) : (
        /* Card content */
        <div className="sl-card-content">
          <span className="sl-class-tag">{classTag}</span>
          <h2 className="sl-name">{name}</h2>
          <p className="sl-title">{title}</p>
          <div className="sl-divider" />

          {stats && (
            <div className="sl-stats">
              <StatBar label="STR" value={stats.str} colorClass="bar-str" />
              <StatBar label="AGI" value={stats.agi} colorClass="bar-agi" />
              <StatBar label="INT" value={stats.int} colorClass="bar-int" />
            </div>
          )}

          <div className="sl-mana-row">
            <span className="sl-mana-label">Mana</span>
            {manaInfinite
              ? <span className="sl-infinity">∞</span>
              : <span className="sl-mana-val">{stats ? Math.round((stats.str + stats.agi + stats.int) * 1.4) : '—'}</span>
            }
          </div>
        </div>
      )}
    </div>
  )
}

export default Card