import React, { useRef } from 'react'
import '../Testimonials/Testimonials.css'
import next_icon from '../../assets/Images/next-icon.png'
import back_icon from '../../assets/Images/back-icon.png'
import user_1 from '../../assets/Images/user-1.png'
import user_2 from '../../assets/Images/user-2.png'
import user_3 from '../../assets/Images/user-3.png'
import user_4 from '../../assets/Images/user-4.png'
import slider from 'react-slick'

const Testimonials = () => {
    const slider = useRef();
    let tx =0;

    const slideforwerd =()=>{
        if(tx >-50)
        {
            tx -= 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`
    }
    const slideBackword=()=>{
        if(tx <0)
        {
            tx += 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`
    }


    return (
        <div className='testimonials'>
            <img src={next_icon} alt="" className='next-btn' onClick={slideforwerd} />
            <img src={back_icon} alt="" className='back-btn' onClick={slideBackword} />
            <div className="slider">
                <ul ref={slider}>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_1} alt="" />
                                <div>
                                    <h3>Nancy Wheeler</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>
                                Choosing to pursue my degree at Edusity was one of the
                                best decision I'ver ever made. The supportive community,
                                state-of-the-art facilities, and commoitent to acadamic excellence have
                                truelyexceed my expectation.
                            </p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_2} alt="" />
                                <div>
                                    <h3>Steve harington</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>
                                Choosing to pursue my degree at Edusity was one of the
                                best decision I'ver ever made. The supportive community,
                                state-of-the-art facilities, and commoitent to acadamic excellence have
                                truelyexceed my expectation.
                            </p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_3} alt="" />
                                <div>
                                    <h3>Robin Nessasly</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>
                                Choosing to pursue my degree at Edusity was one of the
                                best decision I'ver ever made. The supportive community,
                                state-of-the-art facilities, and commoitent to acadamic excellence have
                                truelyexceed my expectation.
                            </p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_4} alt="" />
                                <div>
                                    <h3>Dustin handerson</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>
                                Choosing to pursue my degree at Edusity was one of the
                                best decision I'ver ever made. The supportive community,
                                state-of-the-art facilities, and commoitent to acadamic excellence have
                                truelyexceed my expectation.
                            </p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Testimonials