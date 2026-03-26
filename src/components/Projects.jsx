import React, { useState } from 'react';
import '../assets/styling/Projects.scss'; // Change from .scss to .css

const Projects = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projects = [
    {
      icon: 'fa-briefcase',
      title: 'Job Portal Website',
      description: 'Complete job portal platform with job listings, advanced search, and user authentication. Users can browse positions, apply for jobs, and manage applications. Implemented secure authentication and responsive design.',
      tech: ['React', 'Node.js', 'Express', 'MySQL'],
      videoUrl: 'https://youtu.be/YdiVr6KCiDE',
      videoType: 'youtube',
      githubLink: 'https://github.com/yourusername/job-portal',
      liveDemo: 'https://job-portal-demo.com' // Added live demo link
    },
    {
      icon: 'fa-book-open',
      title: 'Online Writing and Publishing System',
      description: 'Comprehensive publishing platform allowing authors to publish and manage books on genre-specific pages. Features include manuscript upload, genre categorization, reading interface, and user management.',
      tech: ['React', 'PHP', 'Laravel', 'MySQL'],
      videoUrl: 'https://youtu.be/be2Vt0PzAFM',
      videoType: 'youtube',
      githubLink: 'https://github.com/yourusername/writing-platform',
      liveDemo: 'https://writing-platform-demo.com'
    },
    {
      icon: 'fa-calendar-alt',
      title: 'Event Management System',
      description: 'User-friendly event management system enabling users to create, organize, and manage events. Features include event creation, participant management, scheduling, and notifications with intuitive UI.',
      tech: ['Java', 'Spring Boot', 'MySQL'],
      videoUrl: 'https://youtu.be/_mYIHQmts1s',
      videoType: 'youtube',
      githubLink: 'https://github.com/yourusername/event-management',
      liveDemo: 'https://event-management-demo.com'
    }
  ];

  const openVideoModal = (videoUrl, videoType) => {
    setSelectedVideo({ url: videoUrl, type: videoType });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedVideo(null);
  };

  // Function to convert YouTube URLs to embed format
  const getEmbedUrl = (url, type) => {
    if (type === 'youtube') {
      // Handle youtu.be format
      if (url.includes('youtu.be')) {
        const videoId = url.split('/').pop();
        return `https://www.youtube.com/embed/${videoId}`;
      }
      // Handle youtube.com/watch?v= format
      if (url.includes('watch?v=')) {
        const videoId = url.split('v=')[1].split('&')[0];
        return `https://www.youtube.com/embed/${videoId}`;
      }
      // Handle direct embed URL
      if (url.includes('/embed/')) {
        return url;
      }
      return url;
    } else if (type === 'vimeo') {
      // Handle Vimeo URLs
      if (url.includes('vimeo.com/')) {
        const videoId = url.split('/').pop();
        return `https://player.vimeo.com/video/${videoId}`;
      }
      return url;
    }
    return url;
  };

  return (
    <>
      <section id="projects" className="section">
        <div className="container">
          <h2>Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-icon">
                  <i className={`fas ${project.icon}`}></i>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
                
                {/* Video Button */}
                {project.videoUrl && (
                  <button 
                    className="video-btn"
                    onClick={() => openVideoModal(project.videoUrl, project.videoType)}
                  >
                    <i className="fas fa-play-circle"></i> Watch Demo Video
                  </button>
                )}
                
                {/* Project Links */}
                <div className="project-links">
                  {project.githubLink && (
                    <a 
                      href={project.githubLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <i className="fab fa-github"></i> Code
                    </a>
                  )}
                  {project.liveDemo && (
                    <a 
                      href={project.liveDemo} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <i className="fas fa-external-link-alt"></i> Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {isModalOpen && selectedVideo && (
        <div className="video-modal" onClick={closeModal}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={closeModal}>
              <i className="fas fa-times"></i>
            </button>
            <div className="video-container">
              <iframe
                src={getEmbedUrl(selectedVideo.url, selectedVideo.type)}
                title="Project Demo Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;