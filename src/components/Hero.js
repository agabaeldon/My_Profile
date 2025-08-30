import React from 'react';
import profileImg from '../assets/profile.jpeg';

function Hero() {
  return (
    <section id="home" className="section hero">
      <div className="container hero-grid">
        <div style={{ justifySelf: 'center', position: 'relative' }}>
          <div className="rotating-border">
            <img 
              src={profileImg}
              alt="Agaba Eldon" 
              style={{ 
                width: 240, 
                height: 240, 
                objectFit: 'cover', 
                borderRadius: '50%',
                position: 'relative',
                zIndex: 2
              }} 
            />
          </div>
        </div>
        <div>
          <h1>Hello, I'm <span style={{ color: 'var(--brand)' }}>Agaba Eldon</span></h1>
          <h2>Full-Stack & Mobile Developer</h2>
          <p>
            I specialize in building modern, scalable web applications and cross-platform mobile apps with clean code and exceptional user experiences. 
            Passionate about creating solutions that make a difference through innovative technology.
          </p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '24px' }}>
            <a href="#projects" className="btn">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Get In Touch</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;


