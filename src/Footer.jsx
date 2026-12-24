import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer"  id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <div>
            <div className="footer-name">Harsh Rajput.</div>
            <div className="footer-desc">Mobile, web, and full-stack development with a focus on clear, usable digital experiences.</div>
          </div>
        </div>
        <div className="footer-columns">
          <div className="footer-col">
            <div className="footer-col-title">Navigation</div>
            <ul>
              <li><Link to="/" replace>Home</Link></li>
              <li><Link to="/skills">Skills</Link></li>
              <li><Link to="/" state={{ scrollTo: 'about' }}>About</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/" state={{ scrollTo: 'contact' }}>Contact</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">Contact</div>
            <ul>
              <li><a href="tel:+919824156034">+91 9824156034</a></li>
              <li><a href="mailto:rajputharsh9825@gmail.com">rajputharsh9825@gmail.com</a></li>
              <li>Vadodara, Gujarat, India</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div>Copyright © {new Date().getFullYear()} <span className="footer-highlight">Harsh Rajput.</span> All Rights Reserved.</div>
      </div>
    </footer>
  );
} 