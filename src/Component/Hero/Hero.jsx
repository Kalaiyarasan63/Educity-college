import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/Images/dark-arrow.png'
// import {useNavigate} from 'react-router-dom'

const Hero = () => {

  // const navigate = useNavigate();
  // const handleClick=()=>{
  //   navigate('/herocontent');
  // }

  return (
    <div className='hero container'>
        <div className="hero-text">
            <h1>We Ensure better education for a better world</h1>
            <p>Our cutting-edge curriculum is designed to empower stuents with the
                knowledge, skills, and experiences needed to excwl in the dynamic
                field for education.
            </p>
            <button className='btn' >Explore more  <img src={dark_arrow} alt="" /> {/* onclick={handleClick}  */}
            </button>
        </div>
    </div>
  )
}

export default Hero