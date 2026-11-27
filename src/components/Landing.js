import React from 'react'
import { FiArrowDown } from 'react-icons/fi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import profile from '../assets/png/Q31A8543 copy.jpg'
import { headerData } from '../data/headerData'
import { socialsData } from '../data/socialsData'
import './Portfolio.css'

function Landing() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Available for opportunities</p>
          <h1>Hi, I'm <strong>{headerData.name}</strong></h1>
          <h2>{headerData.title}</h2>
          <p className="hero-description">{headerData.desciption}</p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">View my work <FiArrowDown /></a>
            <a className="button-secondary" href="#contacts">Get in touch</a>
          </div>
          <div className="social-row">
            <a href={socialsData.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href={socialsData.linkedIn} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-ring">
            <img src={profile} alt={headerData.name} />
          </div>
         
        </div>
      </div>
    </section>
  )
}

export default Landing
