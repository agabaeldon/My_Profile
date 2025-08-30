import React from 'react';

const projects = [
  {
    name: 'E-Commerce Platform',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1400&auto=format&fit=crop',
    description: 'Full-stack e-commerce solution with user authentication, product management, shopping cart, and payment integration.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe API'],
    live: '#',
    code: '#',
    featured: true
  },
  {
    name: 'Task Management App',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1400&auto=format&fit=crop',
    description: 'Collaborative project management tool with real-time updates, task assignments, and progress tracking.',
    tech: ['React', 'Socket.io', 'Express.js', 'PostgreSQL'],
    live: '#',
    code: '#',
    featured: true
  },
  {
    name: 'Fitness Tracker App',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1400&auto=format&fit=crop',
    description: 'Cross-platform mobile app for tracking workouts, nutrition, and fitness goals with offline support.',
    tech: ['React Native', 'Redux', 'SQLite', 'Expo'],
    live: '#',
    code: '#',
    featured: true
  },
  {
    name: 'Weather Dashboard',
    image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=1400&auto=format&fit=crop',
    description: 'Interactive weather application with location-based forecasts, charts, and responsive design.',
    tech: ['React', 'Chart.js', 'OpenWeather API', 'CSS Grid'],
    live: '#',
    code: '#',
    featured: false
  },
  {
    name: 'Portfolio Website',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1400&auto=format&fit=crop',
    description: 'Modern, responsive portfolio showcasing projects and skills with smooth animations and SEO optimization.',
    tech: ['React', 'CSS3', 'Framer Motion', 'Netlify'],
    live: '#',
    code: '#',
    featured: false
  },
  {
    name: 'Blog CMS',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1400&auto=format&fit=crop',
    description: 'Content management system with markdown support, user roles, and admin dashboard.',
    tech: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    live: '#',
    code: '#',
    featured: false
  },
  {
    name: 'Social Media Dashboard',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1400&auto=format&fit=crop',
    description: 'Analytics dashboard for social media metrics with data visualization and reporting tools.',
    tech: ['React', 'D3.js', 'Node.js', 'MongoDB'],
    live: '#',
    code: '#',
    featured: false
  },
  {
    name: 'Food Delivery App',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?q=80&w=1400&auto=format&fit=crop',
    description: 'Mobile app for food ordering with real-time tracking, payment integration, and restaurant management.',
    tech: ['Flutter', 'Firebase', 'Google Maps API', 'Stripe'],
    live: '#',
    code: '#',
    featured: false
  }
];

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h3 style={{ marginBottom: 16, textAlign: 'center' }}>Featured Projects</h3>
        <p style={{ textAlign: 'center', marginBottom: 48, color: 'var(--muted)', fontSize: '1.1rem' }}>
          Here are some of the projects I've worked on. Each one represents a unique challenge and learning opportunity.
        </p>
        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.name} className={`card ${project.featured ? 'featured' : ''}`}>
              <div className="card-image">
                <img src={project.image} alt={project.name} />
                {project.featured && (
                  <div className="featured-badge">Featured</div>
                )}
              </div>
              <div className="card-body">
                <h4>{project.name}</h4>
                <p>{project.description}</p>
                <div className="tech">
                  {project.tech.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="links">
                  <a href={project.live} className="btn">Live Demo</a>
                  <a href={project.code} className="btn btn-secondary">Source Code</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;


