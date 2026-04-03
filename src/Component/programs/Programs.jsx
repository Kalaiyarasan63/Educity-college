import React from 'react'
import './Programs.css'
import Program_1 from '../../assets/Images/Program-1.png'
import Program_2 from '../../assets/Images/Program-2.png'
import Program_3 from '../../assets/Images/Program-3.png'
import Program_icon_1 from '../../assets/Images/Program-icon-1.png'
import Program_icon_2 from '../../assets/Images/Program-icon-2.png'
import Program_icon_3 from '../../assets/Images/Program-icon-3.png'
import white_arrow from '../../assets/Images/white-arrow.png'
// import ProgContent from '../../ComponentContent/ProgContent/ProgContent.jsx'
// import { Link } from 'react-scroll'
// import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'


const Programs = () => {
    // const navigate = useNavigate();

    // const changepage = () => {
    //     navigate('/progcontent');
    // }

    return (
        <div>
            <div className='programs' id='pro'>
                <div className="pro">
                    <img src={Program_1} alt="" />
                    <div className="caption">
                        <img src={Program_icon_1} alt="" />
                        <p>Graduation degree</p>
                    </div>
                </div>
                <div className="pro">
                    <img src={Program_2} alt="" />
                    <div className="caption">
                        <img src={Program_icon_2} alt="" />
                        <p>Master's degree</p>
                    </div>
                </div>
                <div className="pro">
                    <img src={Program_3} alt="" />
                    <div className="caption">
                        <img src={Program_icon_3} alt="" />
                        <p>Post Graduation</p>
                    </div>
                </div>
            </div>
            {/* <Router>
                <Routes>
                    <Route path="/progcontent" element={<ProgContent/>} />
                </Routes>
                </Router> */}
            <button id='btn' className='btn dark-btn'>more Programs<img src={white_arrow} alt="" /></button>
        </div>
    )
}

export default Programs