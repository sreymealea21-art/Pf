import React from 'react';
import '../assets/styling/Education.scss';

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <h2>Education</h2>
        <div className="education-grid">
          <div className="edu-card">
            <div className="edu-icon">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <div className="edu-content">
              <h3>Bachelor of Information Technology Engineering</h3>
              <div className="edu-institution">Royal University of Phnom Penh</div>
              <div className="edu-date">2022 – Present</div>
              <p>Core focus: Software Engineering, AI Fundamentals, Full-stack development, and research initiatives. Maintaining strong academic standing while contributing to faculty projects.</p>
            </div>
          </div>
          
          <div className="edu-card">
            <div className="edu-icon">
              <i className="fas fa-school"></i>
            </div>
            <div className="edu-content">
              <h3>High School Diploma</h3>
              <div className="edu-institution">Bun Rany Hun Sen Chan Thnal High School</div>
              <div className="edu-date">2019 – 2021</div>
              <p>Graduated with distinction, strong foundation in mathematics, sciences, and critical thinking.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;