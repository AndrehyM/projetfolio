import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'animate.css/animate.min.css';
import './Project.css';
import img1 from '../assets/1.png'
import img2  from '../assets/projet2_1.jpg'
import img3  from '../assets/facturationapp.png'
import img4  from '../assets/atr.png'
import img5  from '../assets/apici3_1.jpg'
import img6  from '../assets/ecolev1.jpeg'
import img7  from '../assets/desktop_1.jpg'
import img8 from '../assets/pro45_1.jpg'
import img9  from '../assets/calculer-o.jpg'

const projects = [
  {
    title: 'Portfolio',
    image: img1,
    description: 'Interactive personal website with simple animations.',
    goals: ['Showcase my projects', 'Immersive experience'],
    tech: [
      { name: 'React js + Vite', icon: 'code' },
      { name: 'Bootstrap 5', icon: 'bootstrap' },
      { name: 'Bootstrap-icons', icon: 'bootstrap' },
      { name: 'Vanta', icon: 'code' },
      { name: 'react-leaflet', icon: 'code' }
    ],
    isOnline: true
  },
  {
    title: 'Mozika m-lay',
    image: img2,
    description: 'Interactive personal website with simple animations.',
    goals: ['Showcase my projects', 'Immersive experience'],
    tech: [
      { name: 'React js + Vite', icon: 'code' },
      { name: 'Bootstrap 5', icon: 'bootstrap' },
      { name: 'Bootstrap-icons', icon: 'bootstrap' }
    ],
    demoLink: 'https://musicmlay.vercel.app/',
    isOnline: true
  },
  {
    title: 'Factureo',
    image: img3,
    description: 'Web app to generate product invoices in PDF.',
    goals: ['Simplify user tasks', 'Store invoice data'],
    tech: [
      { name: 'Bootstrap 5', icon: 'bootstrap' },
      { name: 'Code Igniter 3', icon: 'code' },
      { name: 'MySQL', icon: 'database' }
    ],
    isOnline: false
  },
  {
    title: 'A.T.R Website',
    image: img4,
    description: 'Website for Anosy TV and Radio-communication company.',
    goals: ['Present A.T.R nationally and internationally', 'Satisfy partners and clients'],
    tech: [
      { name: 'React js', icon: 'code-slash' },
      { name: 'Bootstrap 5', icon: 'bootstrap' },
      { name: 'Animate css', icon: 'code' },
      { name: 'Spring Boot 3', icon: 'code' },
      { name: 'Spring Security', icon: 'code' },
      { name: 'JWT', icon: 'code' },
      { name: 'MySQL', icon: 'database' }
    ],
    isOnline: false
  },
  {
    title: 'API REST with Code Igniter 3',
    image: img5,
    description: 'Introduction to REST API using Code Igniter 3.',
    goals: ['Learn API usage', 'Gain technical skills'],
    tech: [
      { name: 'Code Igniter 3', icon: 'code' },
      { name: 'REST server', icon: 'code' },
      { name: 'POSTMAN', icon: 'cloud' }
    ],
    isOnline: false
  },
  {
    title: 'E-cole Web App',
    image: img6,
    description: 'Admin interface for grade management.',
    goals: ['Modern design', 'Smooth navigation'],
    tech: [
      { name: 'Code Igniter 3', icon: 'code' },
      { name: 'Bootstrap', icon: 'bootstrap' }
    ],
    isOnline: false
  },
  {
    title: 'Note/Attendance Desktop App',
    image: img7,
    description: 'Desktop app for managing grades and attendance in schools.',
    goals: ['Practice Java Swing', 'Time management'],
    tech: [
      { name: 'Java Swing', icon: 'code' },
      { name: 'Flatlaf', icon: 'folder' }
    ],
    isOnline: false
  },
  {
    title: 'Last Portfolio',
    image: img8,
    description: 'Interactive personal website with simple animations.',
    goals: ['Practice React js ', 'Gain technical skills'],
    tech: [
      { name: 'React js + Vite', icon: 'code' },
      { name: 'Bootstrap 5', icon: 'bootstrap' },
      { name: 'Bootstrap-icons', icon: 'bootstrap' }
    ],
    isOnline: true
  },
  {
    title: 'H-ISA0',
    image: img9,
    description: 'Web app designed to help my little brother improve his math skills with modern UI/UX.',
    goals: ['Practice JavaScript', 'Time management'],
    tech: [
      { name: 'HTML5', icon: 'code' },
      { name: 'CSS3', icon: 'code' },
      { name: 'JavaScript', icon: 'code' }
      
    ],
    demoLink: 'https://h-isao.vercel.app/',
    isOnline: true
  }
];

const ProjectCard = () => {
  return (
    <div className="container-fluid py-5 bg-black" id="project">
      <div className="container py-5">
        <h2 className="text-center mb-5 display-5 fw-bold mt-5 text-light">Projects.</h2>
        <div className="row g-4">
          {projects.map((project, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="shadow rounded p-3 h-100 animate__animated animate__fadeIn project-card">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h5 className="mb-0 text-light">{project.title}</h5>
                  <span className={`badge ${project.isOnline ? 'bg-success' : 'bg-danger'}`}>
                    {project.isOnline ? '🟢 Online' : '🔴 Offline'}
                  </span>
                </div>

                <img
                  src={project.image}
                  alt={project.title}
                  className="img-fluid rounded mb-3"
                  style={{ objectFit: 'cover', maxHeight: '200px' }}
                />

                <p className="text-light">{project.description}</p>

                <h6 className="text-light">Goals:</h6>
                <ul className="text-light">
                  {project.goals.map((goal, i) => (
                    <li key={i}>{goal}</li>
                  ))}
                </ul>

                <h6 className="text-light">Technologies:</h6>
                <div className="d-flex flex-wrap gap-2 mb-2">
                  {project.tech.map((item, i) => (
                    <span key={i} className="badge bg-secondary">
                      <i className={`bi bi-${item.icon} me-1`}></i> {item.name}
                    </span>
                  ))}
                </div>

                <div className="mt-3 text-center">
                  {project.demoLink && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn w-100 btn-success me-2"
                    >
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
