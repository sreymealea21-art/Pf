import React from 'react'
import { achievementData } from '../data/achievementData'
import './Portfolio.css'

function Achievement() {
  return (
    <section className="section achievement" id="achievements">
      <div className="section-heading">
        <p>06 / Community</p>
        <h2>Leadership &amp; Activities</h2>
      </div>
      <div className="achievement-grid">
        {achievementData.achievements.map(item => (
          <article key={item.id}>
            <p className="timeline-year">{item.date} / {item.field}</p>
            <h3>{item.title}</h3>
            <p>{item.details}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Achievement
