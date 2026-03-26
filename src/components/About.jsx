import React from 'react';
import '../assets/styling/About.scss';

const About = () => {
  const skills = [
    { name: 'HTML5', icon: 'fab fa-html5' },
    { name: 'CSS3', icon: 'fab fa-css3-alt' },
    { name: 'React.js', icon: 'fab fa-react' },
    { name: 'Node.js', icon: 'fab fa-node-js' },
    { name: 'PHP', icon: 'fab fa-php' },
    { name: 'Python', icon: 'fab fa-python' },
    { name: 'Java', icon: 'fab fa-java' },
    { name: 'Kotlin', icon: 'fas fa-code' },
    { name: 'JavaScript', icon: 'fab fa-js' },
    { name: 'MySQL', icon: 'fas fa-database' },
    { name: 'Git', icon: 'fab fa-git-alt' },
    { name: 'Bootstrap', icon: 'fab fa-bootstrap' },
    { name: 'Tailwind CSS', icon: 'fas fa-wind' },
    { name: 'Express', icon: 'fas fa-server' },
    { name: 'Spring Boot', icon: 'fas fa-leaf' },
    { name: 'Laravel', icon: 'fab fa-laravel' }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <h2>Who I am</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Hello! My name is <strong>Thoeurng Sreymealea</strong>. I am a dedicated IT Engineering student 
              at the Royal University of Phnom Penh, driven by a deep commitment to advancing software 
              development and AI research.
            </p>
            <p>
              With a solid foundation in fullstack engineering, I have successfully developed both complex 
              web applications and mobile platforms—specializing in React.js and Node.js for systems like 
              job portals and event management. I am strongly interested in active involvement in AI research, 
              specifically exploring how intelligent algorithms can revolutionize software architecture across 
              web and mobile ecosystems. My goal is to bridge the gap between academic theory and high-impact, 
              innovative applications. Beyond coding, I serve as a Student Ambassador and dedicated volunteer 
              for faculty initiatives.
            </p>
          </div>
          
          <div className="skills-section">
            <h3>
              <i className="fas fa-cogs"></i> Tech Stack & Tools
            </h3>
            <div className="skills-cloud">
              {skills.map((skill, index) => (
                <span key={index} className="skill-chip">
                  <i className={skill.icon}></i> {skill.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;