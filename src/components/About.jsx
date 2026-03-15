import React from 'react';

const About = () => {
  return (
    <section id="about">
      <p className="section__text__p1">Get To Know More</p>
      <p className="title">About Me</p>
      <div className="section-container">
        <div className="section__pic-container">
          <img src={process.env.PUBLIC_URL + '/assets/about/picture/picture-1.jpg'} alt="About me" className="about-pic" />
        </div>
        <div className="about-details-container">
          <div className="about-containers">
            <div className="details-container">
              <img src={process.env.PUBLIC_URL + '/assets/education.png'} alt="Education icon" className="icon" />
              <h3>Education</h3>
              <p>
                B.Eng. Computer Engineering <br />
                Faculty of Engineering, Kasetsart University Sriracha Campus <br />
                (Expected Graduation: 2026) GPAX: 3.18
              </p>
            </div>
          </div>
          <div className="text-container">
            <p>
              <br />
              I am a computer engineering student, 22 years old who is interested in technology and programming.
              I currently have basic programming skills and am constantly learning and improving myself.
              I love coding and always find time to improve myself.
              I am a responsible person and am always eager to learn new things.
            </p>
          </div>
        </div>
      </div>
      <img src={process.env.PUBLIC_URL + '/assets/arrow.png'} alt="Arrow icon" className="icon arrow" onClick={() => window.location.href = '#projects'} />
    </section>
  );
};

export default About;
