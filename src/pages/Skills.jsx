import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'animate.css/animate.min.css';
import img1 from '../assets/react _1.jpg'
import img2 from '../assets/favicon.ico'
import img3 from '../assets/spring_1.jpg'
import img4 from '../assets/java_1.jpg'
import img5 from '../assets/boots.png'
import img6 from '../assets/sql_1.jpg'
import img7 from '../assets/ps_1.jpg'
import img8 from '../assets/github_1.jpg'
import img9 from '../assets/analysesi.png'
import img10 from '../assets/post_1.jpg'
import img11 from '../assets/intllij_1.jpg'
import img12 from '../assets/vb_1.jpg'
import img13 from '../assets/vs_1.jpg'
import img14 from '../assets/eclipse.jpg'
const skills = [
  { name: 'React.js', icon:img1 , animationDelay: '0.1s' },
  { name: 'Code Igniter 3', icon: img2, animationDelay: '0.2s' },
  { name: 'Spring Boot 3', icon: img3, animationDelay: '0.3s' },
  { name: 'Java Swing', icon: img4, animationDelay: '0.4s' },
  { name: 'Bootstrap 5', icon: img5, animationDelay: '0.5s' },
  { name: 'SQL-MYSQL', icon: img6, animationDelay: '0.6s' },
  { name: 'Photoshop ', icon: img7, animationDelay: '0.7s' },
  { name: 'Git-Github', icon: img8, animationDelay: '0.8s' },
  { name: 'Analyse SI', icon:img9, animationDelay: '0.9s' },
  { name: 'POSTMAN', icon: img10, animationDelay: '1s' },
  { name: 'INTELLIJ', icon: img11, animationDelay: '1.2s' },
  { name: 'ORACLE VB', icon: img12, animationDelay: '1.3s' },
  { name: 'ECLIPSE', icon: img14, animationDelay: '1.3s' },
  { name: 'VSCODE', icon: img13, animationDelay: '1.4s' },
];

function SkillsSection() {
  
  const sectionStyle = {
    backgroundColor: '#0d0d0d', 
    color: '#ffffff',
    padding: '80px 0',
  };
  
 
  const skillCardStyle = {
    backgroundColor: '#0d0d0d', 
    border: '1px solid #333',
    borderRadius: '10px',
    minHeight: '150px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'transform 0.3s, box-shadow 0.3s', 
  };
  
  
  const handleHover = (e, isEntering) => {
    e.currentTarget.style.transform = isEntering ? 'translateY(-5px)' : 'translateY(0)';
    e.currentTarget.style.boxShadow = isEntering ? '0 10px 20px rgba(0, 0, 0, 0.5)' : 'none';
  };

  return (
    <section style={sectionStyle} id="skills" className='container-fluid bg-black'>
      <div className="container ">
        <div className="text-center mb-5">
          <h2 className="display-5  animate__animated animate__fadeIn text-ligth">Skills.</h2>
          <p className="text-white lead animate__animated animate__fadeIn animate__delay-1s">
            Technologies, Tools, Software
          </p>
        </div>

        
        <div className="row g-4"> 
          {skills.map((skill, index) => (
            
            <div 
              key={index} 
              className="col-6 col-sm-4 col-lg-2"
            >
              <div 
                className={`card text-center p-3 h-100 animate__animated animate__zoomIn`} 
                style={{
                    ...skillCardStyle, 
                    animationDelay: skill.animationDelay
                }}
                onMouseEnter={(e) => handleHover(e, true)}
                onMouseLeave={(e) => handleHover(e, false)}
              >
                {/* Espace pour l'icône / logo */}
                <div className="card-img-top mb-2" style={{ fontSize: '3rem', color: '#6a67f7' }}>
                <img
                      src={`${skill.icon}`}
                      alt={skill.name}
                      className="me-3 rounded-1 shadow"
                      style={{ width: '40px', height: '40px' }}
                    />
                </div>
              
                <div className="card-body p-0">
                  <h5 className="card-title fw-normal fs-6 text-white">{skill.name}</h5>
                </div>
                
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </section>
  );
}

export default SkillsSection;