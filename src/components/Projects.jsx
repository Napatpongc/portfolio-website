import React, { useState } from 'react';
import { projectsData } from '../data/projectsData';
import Modal from './Modal';

const Projects = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const handleOpenModal = (project) => {
    setActiveProject(project);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setActiveProject(null);
  };

  return (
    <section id="projects">
      <p className="section__text__p1">Browse My Recent</p>
      <h1 className="title">Projects</h1>
      <div className="experience-details-container">
        <div className="about-containers">
          {projectsData.map(project => (
            <div key={project.id} className="details-container color-container project-card">
              <div className="article-container">
                <div style={{ width: '100%', height: '180px', overflow: 'hidden', marginBottom: '1rem' }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    className="project-img"
                  />
                </div>
              </div>
              <h2 className="experence-sub-title project-title">{project.title}</h2>
              <p className="project-desc">{project.description}</p>
              <div className="btn-container">
                <button
                  className="btn btn-color-2 project-btn"
                  onClick={() => handleOpenModal(project)}
                >
                  View More
                </button>
                <button
                  className="btn btn-color-2 project-btn"
                  onClick={() => window.location.href = project.githubRepo}
                >
                  Github
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <img
        src={process.env.PUBLIC_URL + '/assets/arrow.png'}
        alt="Arrow icon"
        className="icon arrow"
        onClick={() => window.location.href = '#experience'}
      />
      {activeProject && (
        <Modal
          isOpen={modalOpen}
          onClose={handleCloseModal}
          title={activeProject.modalTitle}
          contentHTML={activeProject.modalContent}
        />
      )}
    </section>
  );
};

export default Projects;
