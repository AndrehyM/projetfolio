import React, { useEffect, useState} from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import  'bootstrap-icons/font/bootstrap-icons.css'

import 'animate.css/animate.min.css'
import './Home.css'
import image from '../assets/tet_1.jpg'
import Navbar from '../composants/Navbar'
const Home = () => {
    const textes =[
        " Andry RAMANANTSOA",
        " Web Developer",
        " Desktop Developer"
    ];
    const[loopNum, setLoopNum] = useState(0);
    const[isDeleting, setIsDeleting] = useState('');
     const[texte, setText] = useState('');
     const [delta, setDelta] = useState(300 - Math.random() * 100);
     const period = 3000;

     useEffect(() => {
        const ticker = setInterval(()=> {
           tick();
        },delta);
        return ()=> clearInterval(ticker);
     }, [ texte ]);

     const tick = () => {
        let i = loopNum % textes.length;
        let fullText = textes[i];
        let updatedText = isDeleting ? fullText.substring(0, texte.length - 1) : fullText.substring(0, texte.length + 1) ;
        setText(updatedText);

        if(isDeleting) { 
          setDelta(prevDelta => prevDelta / 3);
        }
        if(!isDeleting && updatedText === fullText){ 
          setIsDeleting(true);
          setDelta(period);
        }else if(isDeleting && updatedText === ""){ 
          setIsDeleting(false);
          setLoopNum(loopNum + 1);
          setDelta(500);
        }

    };
  return (
    <div >
      <Navbar/>
      <div className='container-fluid mt-5 py-5' id="home">
      <div className='row align-items-center mt-5 py-5'>
      <div className='col-md-6 py-5 text-center'>
      <h1 className="text-center animate__animated animate__fadeInDown fs-2 text-light">Hi  <i className='bi bi-person-raised-hand fs-1'></i>, I am </h1>
      <h2 className="text-success transition-text text-center display-4 mb-3 fw-bolder "> {texte}</h2>
      <a  href="/public/cv pro.pdf" className="btn btn-lg btn-success mt-3 animate__animated  animate__bounce text-light shadow " download> <i className="bi bi-download"></i>  Resume</a>
      </div>
      <div className='col-md-6 text-center '>
      <img
              src={image}
              alt="Illustration"
              className="img-fluid rounded-circle border  shadow animate__animated animate__bounceInRight"
              style={{ width: '300px', height: '300px', objectFit: 'cover', borderWidth: '8px' }}
            />
            <div className='mb-5 animate__animated animate__fadeInUp animate__delay-2s p-2' >
            <a href="https://www.linkedin.com/in/andrehy-mivonona" className="text-success mx-3 fs-4 link">
              <i className="bi bi-linkedin fs-4"></i>
            </a>
            <a href="https://github.com/AndrehyM" className="text-success  mx-3 fs-4 link">
              <i className="bi bi-github fs-4"></i>
            </a>
            <a href="mailto:mivononaandrehy@gmail.com" className="text-success  mx-3 fs-4 link">
              <i className="bi bi-send-fill fs-4"></i>
            </a>
            <a href="https://www.facebook.com/profile.php?id=100071778245712" className="text-success  mx-3 fs-4 link">
              <i className="bi bi-facebook fs-4"></i>
            </a>
            </div>
           
      </div>
      </div>
      </div>
      
    </div>
  )
}

export default Home
