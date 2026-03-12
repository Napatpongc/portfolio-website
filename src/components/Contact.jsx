import React from 'react';

const Contact = () => {
  return (
    <section id="contact">
      <p className="section__text__p1">Get in Touch</p>
      <h1 className="title">Contact Me</h1>
      <div className="contact-info-upper-container">
        <div className="contact-info-container">
          <img
            src={process.env.PUBLIC_URL + '/assets/email.png'}
            alt="email icon"
            className="icon contact-icon email-icon"
          />
          <p>
            <a href="mailto:napatpongct@gmail.com">napatpongct@gmail.com</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
