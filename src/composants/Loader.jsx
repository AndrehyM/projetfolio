import React, { useEffect, useState} from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import  'bootstrap-icons/font/bootstrap-icons.css'
import 'animate.css/animate.min.css'
const Loader = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if(prev < 100) return prev + 1;
                clearInterval(interval);

                return 100;
             });

        }, 30);// durée de chargement  3s
        return ()=> clearInterval(interval);
    }, []);
  return (
    <div className='d-flex flex-column justify-content-center align-items-center vh-100 bg-black text-white animate__animated animate__backInUp'>
     <div className='position-relative' style={{width:'150px', height:'150px'}}>
     <div className='spinner-border text-success' role='status' style={{width:'150px', height:'150px',
     borderWidth:'10px',borderRightColor:'transparent',borderTopColor:'transparent',animationDuration:'1s'}}></div>
     <div className='position-absolute top-50 start-50 translate-middle text-white fw-bold'>
     {progress}%
     </div>
     </div>
    </div>
  );
}

export default Loader
