import React from 'react';

const Profile = () => {
  return (
    <section id="profile">
      <div className="section__pic-container">
        <img src={process.env.PUBLIC_URL + '/assets/profile/profile-pic1.jpg'} alt="Napatpong Chamchoy" className="profile-pic" />
      </div>
      <div className="section__text">
        <p className="section__text__p1">Hello, I'm</p>
        <h1 className="title">Napattarapong</h1>
        <p className="section__text__p2">Computer Engineering Student</p>
        <div className="btn-container">
          <button className="btn btn-color-1" onClick={() => window.location.href = './#contact'}>
            Contact Info
          </button>
        </div>
        <div id="socials-container">
          <img 
            src={process.env.PUBLIC_URL + '/assets/linkedin.png'} 
            alt="My LinkedIn profile" 
            className="icon" 
            onClick={() => window.location.href = 'https://www.linkedin.com/in/napattarapong-chamchoy-b61a3037b/'} 
          />
          <img 
            src={process.env.PUBLIC_URL + '/assets/github.png'} 
            alt="My github profile" 
            className="icon" 
            onClick={() => window.location.href = 'https://github.com/Napatpongc'} 
          />
        </div>
      </div>
    </section>
  );
};

export default Profile;
