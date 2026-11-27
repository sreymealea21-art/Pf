import React from 'react'
import { experienceData } from '../data/experienceData'
import './Portfolio.css'

function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="section-heading">
        <p>04 / Journey</p>
        <h2>Experience</h2>
      </div>
      <div className="experience-grid">
        {experienceData.map(item => (
          <article className="experience-card" key={item.id}>
            <p className="timeline-year">{item.startYear} – {item.endYear}</p>
            {item.type && <span className="experience-type">{item.type}</span>}
            <h3>{item.jobtitle}</h3>
            <p>{item.company}</p>
            {item.details && <p className="experience-details">{item.details}</p>}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience
