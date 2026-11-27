import React from 'react'
import { FaGraduationCap, FaLanguage } from 'react-icons/fa'
import { educationData } from '../data/educationData'
import './Portfolio.css'

function Education() {
  return (
    <section className="section education" id="education">
      <div className="section-heading">
        <p>03 / Education</p>
        <h2>Education</h2>
      </div>
      <div className="education-grid">
        {educationData.map(item => (
          <article className={`education-card ${item.achievement ? 'education-card-featured' : ''}`} key={item.id}>
            <div className="education-card-top">
              <span className="education-icon"><FaGraduationCap aria-hidden="true" /></span>
              <span className="education-years">{item.startYear} – {item.endYear}</span>
            </div>
            <p className="education-level">{item.achievement ? 'Bachelor’s Degree' : 'Secondary Education'}</p>
            <h3>{item.course}</h3>
            <p className="education-institution">{item.institution}</p>
            {(item.achievement || item.languages) && (
              <div className="education-highlights">
                {item.achievement && <span className="education-highlight">{item.achievement}</span>}
                {item.languages && (
                  <span className="education-highlight education-languages">
                    <FaLanguage aria-hidden="true" />
                    {item.languages.join(' · ')}
                  </span>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Education
