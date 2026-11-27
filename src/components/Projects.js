import React from 'react'
import { projectsData } from '../data/projectsData'
import SingleProject from './SingleProject'
import './Portfolio.css'

function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="section-heading">
        <p>05 / Selected work</p>
        <h2>Featured Projects</h2>
      </div>
      <div className="projects-grid">
        {projectsData.map(project => (
          <SingleProject
            key={project.id}
            id={project.id}
            name={project.projectName}
            desc={project.projectDesc}
            tags={project.tags}
            code={project.code}
            demo={project.demo}
            videoUrl={project.videoUrl}
            videoType={project.videoType}
            category={project.category}
            image={project.image}
          />
        ))}
      </div>
    </section>
  )
}

export default Projects
