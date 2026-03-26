import React from 'react';
import '../assets/styling/Achievements.scss';

// Import pdf
import ambassadorImg from '../assets/png/image.png';
import edayImg from '../assets/png/image1.png';


const Achievements = () => {
  const achievements = [
    {
      title: '🏅 Student Ambassador - RUPP Faculty of Engineering',
      description: 'Collaborated with faculty team to organize engineering-related academic events and student engagement activities',
      date: '2022 – 2023',
      image: ambassadorImg,
      imageAlt: 'Student Ambassador'
    },
    {
      title: '🤝 Engineering Day (E-Day) Volunteer',
      description: 'Actively assisted in organizing and managing the annual Engineering Day event for the faculty',
      date: '2023',
      image: edayImg,
      imageAlt: 'Engineering Day'
    }
  ];

  const volunteer = [
    {
      title: '📅 E-Day Volunteer Coordinator',
      description: 'Coordinated logistics, supported student workshops, and contributed to faculty-wide tech exhibitions.',
      date: '2023',
    
      imageAlt: 'Volunteer Coordinator'
    },
    {
      title: '🌱 Faculty Outreach Ambassador',
      description: 'Assisted in mentoring freshman students, promoting tech events and collaborative learning culture at RUPP.',
      date: '2022-Present',
  
      imageAlt: 'Outreach Ambassador'
    }
  ];

  return (
    <section id="achievements" className="section">
      <div className="container">
        <h2>Achievements & Leadership</h2>
        
        <div className="achievements-section">
          <h3>
            <i className="fas fa-trophy"></i> Recognitions
          </h3>
          <div className="achievement-list">
            {achievements.map((item, index) => (
              <div key={index} className="achieve-item">
                <div className="achieve-content">
                  <div className="achieve-text">
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                    <div className="date-badge">{item.date}</div>
                  </div>
                  <div 
                    className="achieve-image"
                    style={{ backgroundImage: `url(${item.image})` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="achievements-section">
          <h3>
            <i className="fas fa-heart"></i> Volunteer & Community
          </h3>
          <div className="achievement-list">
            {volunteer.map((item, index) => (
              <div key={index} className="achieve-item">
                <div className="achieve-content">
                  <div className="achieve-text">
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                    <div className="date-badge">{item.date}</div>
                  </div>
                  <div 
                    className="achieve-image"
                    style={{ backgroundImage: `url(${item.image})` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="passionate-note">
          <i className="fas fa-lightbulb"></i>
          <p>Passionate about technology, collaborative teamwork, and making meaningful contributions to academic and community initiatives.</p>
        </div>
      </div>
    </section>
  );
};

export default Achievements;