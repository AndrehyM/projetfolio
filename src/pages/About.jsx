import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'animate.css/animate.min.css';
import './About.css';

const About = () => {
  return (
    <div className="container-fluid py-5 bg-dark text-light" id="about">
      <div className="container py-5">
        <h1 className="text-center text-white animate__animated animate__fadeInDown mb-5">
          About Me.
        </h1>

        <div className="row mb-4">
          <div className="col-md-6 animate__animated animate__fadeInLeft">
            <h2 className="fw-bold">👤 Who am I?</h2>
            <p>
              I'm <strong>Andry Nantenaina</strong>, a passionate and self-taught software engineering student at <strong>CNTEMAD University</strong>. I enjoy learning new technologies and collaborating on innovative projects.
            </p>
          </div>
          <div className="col-md-6 animate__animated animate__fadeInRight">
            <h2 className="fw-bold">📍 Where do I live?</h2>
            <p>
              I live in <strong>Andoharanofotsy, Madagascar</strong>. 
            </p>
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-md-6 animate__animated animate__fadeInLeft ">
            <h2 className="fw-bold">🎓 Education</h2> 
            <ul>
              <li>2026 : First year of a Master's degree in Computer Science at ENI Fianarantsoa(...Loading)</li>
              <li>2025 : First year of a Master's degree in Software Engineering & Databases at CNTEMAD University</li>
              <li>2024–2025: Licence's in Software Engineering & Databases – CNTEMAD(Graduated with merit)</li>
              <li>2019: Scientific Baccalaureate (Series C) – Lycée Andoharanofotsy</li>
              <li>2015: BEPC – CEG Andoharanofotsy</li>
              <li>2012: CEPE – École Privée Mikolo</li>
            </ul>
          </div>
          <div className="col-md-6 animate__animated animate__fadeInRight ">
            <h2 className="fw-bold">🧪 Internships & Experience</h2>
            <ul>
              <li><strong>CenTIC-MADA (May–Aug 2024):</strong> Web app for library management, desktop survey app with Java Swing & MySQL</li>
              <li><strong>Orange Digital Center (May 2025):</strong> Mobile app with Flutter & Dart, weather API integration</li>
            </ul>
          </div>
        </div>

        <div className="text-center mt-5 animate__animated animate__fadeInUp">
          <h2 className="h2">💬 Favorite Quotes</h2>
          <p>"Success is not final, failure is not fatal: It is the courage to continue that counts."</p>
          <p>"Code is poetry. Every line tells a story."</p>
          <p>"“Hard work is worthless for those that don’t believe in themselves.”"</p>
          <p>"“I never go back on my word. That’s my nindo – my ninja way!”"</p>
        </div>
      </div>
    </div>
  );
};

export default About;
