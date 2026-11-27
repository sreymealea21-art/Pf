import React from 'react'
import { aboutData } from '../data/aboutData'
import './Portfolio.css'

function About() {
  return (
    <section className="section about" id="about">
      <div className="section-heading">
        <p>01 / About</p>
        <h2>{aboutData.title}</h2>
      </div>
      <div className="about-card">
        <p>{aboutData.description1}</p>
        <p>{aboutData.description2}</p>
      </div>
    </section>
  )
}

export default About
