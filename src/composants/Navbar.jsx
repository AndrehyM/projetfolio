import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'animate.css/animate.min.css';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="navbar navbar-expand-lg navbar-dark bg-black fixed-top p-4 shadow-sm" data-bs-theme="dark">
      <div className="container animate__animated animate__fadeInDown">
        <a className="navbar-brand " href="#">
          <span className='text-success fs-3'>Mi</span>vonona.
        </a>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
        >
          <i className={`bi ${isMenuOpen ? 'bi-x-lg' : 'bi-list'} fs-3`}></i>
        </button>

        <div
          className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav mx-auto text-center">
             
              <li className="nav-item ">
                <a className="nav-link active me-4 fw-bold" href='#home'>
                 Home
                </a>
              </li>
              <li className="nav-item ">
                <a className="nav-link me-4 fw-bold" href='#about'>
                 About
                </a>
              </li>
              <li className="nav-item ">
                <a className="nav-link me-4 fw-bold" href='#skills'>
                 Skills
                </a>
              </li>
              <li className="nav-item ">
                <a className="nav-link me-4 fw-bold" href='#project'>
                 Projects
                </a>
              </li>
              <li className="nav-item ">
                <a className="nav-link me-4 fw-bold" href='#contact'>
                 Contact
                </a>
              </li>
            
          </ul>

        </div>
      </div>
    </div>
  );
};

export default Navbar;
