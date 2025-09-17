import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer>
      <a href="#" className='footer__logo'>PHS</a>

      <div className="copyright">
          <small>Paballo Henchard Sediro &copy; {new Date().getFullYear()}. All Rights Reserved.</small>
      </div>

      <ul className="footer__permalinks">
        <li><a href="#">Home</a></li>
        <li><a href="#about">About Me</a></li>
        <li><a href="#experience">My Experience</a></li>
        <li><a href="#services">My Services</a></li>
        <li><a href="#contact">Contact Me</a></li>
      </ul>
    </footer>
  )
}

export default Footer