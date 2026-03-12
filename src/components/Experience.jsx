import React, { useState } from 'react';
import { experienceData, techSkillsData } from '../data/experienceData';
import Modal from './Modal';

const Experience = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeExp, setActiveExp] = useState(null);

  const handleOpenModal = (exp) => {
    if (exp.hasModal) {
      setActiveExp(exp);
      setModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setActiveExp(null);
  };

  return (
    <section id="experience">
      <p className="section__text__p1">Explore My</p>
      <h1 className="title">Experience</h1>

      <div className="experience-details-container">
        <div className="about-containers">
          {experienceData.map(exp => (
            <div key={exp.id} className="details-container color-container project-card">
              <div className="article-container">
                <img src={exp.image} alt="Experience icon" className="project-img" />
              </div>
              <h2 className="experience-sub-title project-title">{exp.title}</h2>
              <p className="project-desc">
                {exp.description.split('\n').map((line, idx) => (
                  <React.Fragment key={idx}>
                    {line}
                    <br />
                  </React.Fragment>
                ))}
              </p>
              {exp.hasModal && (
                <div className="btn-container">
                  <div className="btn-container">
                    <button
                      className="btn btn-color-2 project-btn"
                      onClick={() => handleOpenModal(exp)}
                    >
                      View More Info
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Tech Skills Card */}
          <div className="details-container color-container project-card">
            <h2 className="experience-sub-title project-title">Tech Skills</h2>
            <div className="skill-grid">
              {techSkillsData.map((skill, idx) => (
                <div key={idx} className="skill-item">
                  <h3>{skill.category}</h3>
                  <p>{skill.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <img
        src={process.env.PUBLIC_URL + '/assets/arrow.png'}
        alt="Arrow icon"
        className="icon arrow"
        onClick={() => window.location.href = '#contact'}
      />

      {activeExp && activeExp.hasModal && (
        <Modal
          isOpen={modalOpen}
          onClose={handleCloseModal}
          title={activeExp.modalTitle}
          contentHTML={activeExp.modalContent}
        />
      )}
    </section>
  );
};

export default Experience;
