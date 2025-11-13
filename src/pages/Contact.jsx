import React from 'react';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './About.css';

const Contact = () => {
  return (
    <section id="contact" className="py-5  text-white">
      <div className="container">
       
        <h1 className="animate-slide-in h1 fw-bolder text-center mb-4 text-white"> Contact Me.</h1>
        <div className="row">
          
          <div className="col-md-6 mb-4">
            <h3 className="h5 mb-3 animate-slide-in text-success ">Get in touch</h3>
            <ul className="list-unstyled">
              <li className="mb-3">
                <i className="bi bi-geo-alt-fill me-2"></i>
                Antananarivo, Madagascar
              </li>
              <li className="mb-3 animate-slide-in ">
                <i className="bi bi-envelope-fill me-2"></i>
                mivononaandrehy@gmail.com
              </li>
              <li className="mb-3 animate-slide-in ">
                <i className="bi bi-phone-fill me-2"></i>
                +261 38 67 201 46
              </li>
              <li className="mb-3 animate-slide-in ">
                <i className="bi bi-whatsapp me-2"></i>
                +261 38 67 201 46
              </li>
            </ul>
          </div>

        
          <div className="col-md-6">
            <h3 className="h5 mb-3 animate-slide-in ">Follow me</h3>
            <div>
              <a href="https://www.facebook.com/profile.php?id=100071778245712" className="btn btn-outline-light me-2" id='btn'>
                <i className="bi bi-facebook"></i>
              </a>
             
              <a href="https://www.linkedin.com/in/andrehy-mivonona" className="btn btn-outline-light me-2" id='btn'>
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="https://github.com/AndrehyM" className="btn btn-outline-light" id='btn'>
                <i className="bi bi-github"></i>
              </a>
              
            </div>
          </div>
        </div>
      </div>

      
      <footer className=" text-black mt-5 py-4" id='footer'>
        <div className="container">
          <div className="row">
            
            <div className="col-md-6 mb-3">
              <h5 className='animate-slide-in '>About Me</h5>
              <p className='animate-slide-in ' id="p">
                 I am a passionate software engineer specializing in software development and databases. Feel free to reach out for collaborations or inquiries.
              </p>
            </div>

          
            <div className="col-md-6 text-md-end">
              <h5 className='animate-slide-in '>Quick Links</h5>
              <ul className="list-unstyled">
              <li><a href="#home" className="text-white text-decoration-none">Home</a></li>
                <li><a href="#about" className="text-white text-decoration-none">About Me</a></li>
                <li><a href="#skill" className="text-white text-decoration-none">Skills</a></li>
                <li><a href="#project" className="text-white text-decoration-none">Projects</a></li>
                <li><a href="#contact" className="text-white text-decoration-none">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center mt-3">
            <p className="mb-0" id="p">&copy; {new Date().getFullYear()} Andry RAMANANTSOA. All rights reserved.</p>
            
          </div>
        </div>
      </footer>
      
    </section>
  );
};

export default Contact;