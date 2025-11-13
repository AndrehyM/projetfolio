import React, { useState,useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import  'bootstrap-icons/font/bootstrap-icons.css'
import 'animate.css/animate.min.css'
import './index.css'
import Loader from './composants/Loader'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import ProjectCard from './pages/ProjectCard'
import Contact from './pages/Contact'
import BackToTop from './pages/BackToTop '
import FacebookChatButton from './pages/FacebookChatButton'
import VantaBackground from './composants/VantaBackground'


function App() {
 const [loadingComplete, setIsLoadingComplete] = useState(false);
 useEffect(() => {
  const timer = setTimeout(()=>{
    setIsLoadingComplete(true);
  },5000);
  return () => clearTimeout(timer);
}, []);
  return (
    <>
    
    {!loadingComplete  ? (
      
      <Loader  />
    
        
    ) : (
      <div>
      <VantaBackground  />
      <Home  />
      <About  />
      <Skills/>
      <ProjectCard  />
      <Contact  />
      <BackToTop />
      <FacebookChatButton />
      
      </div>
    )}  
    </>
  );
}

export default App
