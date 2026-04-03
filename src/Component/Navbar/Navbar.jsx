import React, { useEffect, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/Images/logo.png'
import { Link } from 'react-scroll';
import menu_icon from '../../assets/Images/menu-icon.png'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
// import Hero from '../Hero/Hero';
// import Herocontent from '../../Content/Herocontent/Herocontent';

const Navbar = () => {

  const [sticky, setSticky] = useState(false);


  useEffect(() => {
    window.addEventListener('scroll', () => {
      window.scrollY > 50 ? setSticky(true) : setSticky(false)
    })
  }, []);

  const [mobileMenu, setMobileMenu] = useState(false);
  const toggleMenu = () => {
    mobileMenu ? setMobileMenu(false) : setMobileMenu(true);
  }


  return (
    <div>
      {/* <Router> */}
        <nav className={`container ${sticky ? 'dark-nav' : ''}`} >
          <img src={logo} alt="" className='logo' />
          <ul className={mobileMenu ? '' : 'mobile-menu'}>
            <li> <Link to='hero' smooth={true} offset={0} duration={1000}>Home</Link></li>
            <li> <Link to='pro' smooth={true} offset={-260} duration={1000}>Program</Link></li>
            <li> <Link to='about' smooth={true} offset={-150} duration={1000}>About us</Link></li>
            <li> <Link to='campus' smooth={true} offset={-260} duration={1000}>Campus</Link></li>
            <li> <Link to='testimonials' smooth={true} offset={-260} duration={1000}>Testimonials</Link> </li>
            <li> <Link to='contact' smooth={true} offset={-260} duration={1000} className='btn'>Contact us</Link></li>
          </ul>
          <img src={menu_icon} alt="" className='menu-icon' onClick={toggleMenu} />
        </nav>
        {/* <Routes>
          <Route path='hero' element={<Hero />}/>
          <Route path='/herocontent' element={<Herocontent />}/>
        </Routes>
      </Router> */}
    </div>
  )
}

export default Navbar