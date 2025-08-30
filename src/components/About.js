import React from 'react';

function About() {
  const skillCategories = {
    'Frontend Development': ['React', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Sass/SCSS', 'Tailwind CSS'],
    'Backend Development': ['Node.js', 'Express.js', 'Python', 'Django', 'RESTful APIs', 'GraphQL'],
    'Mobile Development': ['React Native', 'Flutter', 'iOS Development', 'Android Development', 'Mobile UI/UX'],
    'Database & Tools': ['MongoDB', 'PostgreSQL', 'MySQL', 'Git & GitHub', 'Docker', 'AWS'],
    'Other Skills': ['Responsive Design', 'Progressive Web Apps', 'Testing (Jest, Cypress)', 'CI/CD', 'Agile/Scrum']
  };

  return (
    <section id="about" className="section about">
      <div className="container" style={{ display: 'grid', gap: 32, alignItems: 'start' }}>
        <h3 style={{ textAlign: 'center' }}>About Me</h3>
        <div style={{ display: 'grid', gap: 32, gridTemplateColumns: '1fr', alignItems: 'start', textAlign: 'center' }}>
          <div>
            <p style={{ maxWidth: 760, fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '24px', margin: '0 auto 24px' }}>
              I'm Agaba Eldon, a passionate full-stack software developer with a strong foundation in modern web technologies. 
              I believe in writing clean, maintainable code and creating user experiences that are both beautiful and functional.
            </p>
            <p style={{ maxWidth: 760, fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '32px', margin: '0 auto 32px' }}>
              My approach combines technical expertise with creative problem-solving. I enjoy tackling complex challenges 
              and turning ideas into reality through well-architected solutions. When I'm not coding, you'll find me 
              exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.
            </p>
            
            <h4 style={{ marginBottom: 20, color: 'var(--text)', fontSize: '1.5rem' }}>Technical Skills</h4>
            <div style={{ display: 'grid', gap: '24px', maxWidth: '800px', margin: '0 auto' }}>
              {Object.entries(skillCategories).map(([category, skills]) => (
                <div key={category}>
                  <h5 style={{ marginBottom: '12px', color: 'var(--muted)', fontSize: '1.1rem' }}>{category}</h5>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
                    {skills.map(skill => (
                      <span 
                        key={skill}
                        style={{
                          background: 'var(--panel)',
                          border: '1px solid var(--border)',
                          borderRadius: '20px',
                          padding: '6px 16px',
                          fontSize: '0.9rem',
                          color: 'var(--text)'
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ justifySelf: 'center' }}>
            <img 
              src="https://images.unsplash.com/photo-1517433456452-f9633a875f6f?q=80&w=1000&auto=format&fit=crop" 
              alt="Coding workspace" 
              style={{ 
                width: '100%', 
                maxWidth: 480, 
                borderRadius: 16, 
                border: '1px solid var(--border)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
              }} 
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;


