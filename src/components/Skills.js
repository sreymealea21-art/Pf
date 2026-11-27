import React from 'react'
import { FaBrain, FaEye, FaTools, FaCode, FaDatabase } from 'react-icons/fa'
import { skillsData } from '../data/skillsData'
import './Portfolio.css'

const categoryIcons = [FaBrain, FaEye, FaCode, FaTools, FaDatabase]

function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="section-heading">
        <p>02 / Expertise</p>
        <h2>Skills &amp; Tools</h2>
      </div>
      <div className="skills-grid">
        {skillsData.map((group, index) => {
          const Icon = categoryIcons[index]
          return (
            <article className="skill-category-card" key={group.category}>
              <div className="skill-category-heading">
                <span className="skill-category-icon"><Icon aria-hidden="true" /></span>
                <h3>{group.category}</h3>
              </div>
              <div className="skill-tags">
                {group.skills.map(skill => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Skills
