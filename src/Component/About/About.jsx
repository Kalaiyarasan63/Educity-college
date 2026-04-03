import React from 'react'
import '../About/About.css'
import about_img from '../../assets/Images/about.png'
import play_icon from '../../assets/Images/play-icon.png'

const About = ({setPlaystate}) => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about_img} className='about-img' alt="" />
            <img src={play_icon} className='play-icon' alt=""  onClick={()=>{setPlaystate(true)}}/>
        </div>
        <div className="about-right">
            <h3>About University</h3>
            <h2>Nurturing Tomorrow's Leaders Today</h2>
            <p>Embark on a transformative educational jurney with our university's
                comprehensive education programs. our cutting-edge curriculum is designed to empower students with 
                the knowledge, skills, and experiences neede to excel in the dynamic firld of education.
            </p>
            <p>
                With a focus on innovation, hands-on learning,and personalized mentorship, our programs preper educator
                to make meaningful impact in classrooms, schooland communities.
            </p>
            <p>
                whetever you aspire to become a teacher.administator counselor, or education leader a 
                teacher your GOALour divesrseand hole and unclock your offers or educationl.
            </p>
        </div>
    </div>
  )
}

export default About