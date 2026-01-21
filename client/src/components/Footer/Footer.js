import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaHeart } from 'react-icons/fa';
import { Link } from 'react-scroll';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navigation: [
      { name: 'Home', to: 'hero' },
      { name: 'About', to: 'about' },
      { name: 'Skills', to: 'skills' },
      { name: 'Experience', to: 'experience' },
      { name: 'Projects', to: 'projects' },
      { name: 'Contact', to: 'contact' }
    ],
    social: [
      { name: 'GitHub', icon: <FaGithub />, url: 'https://github.com/yourusername' },
      { name: 'LinkedIn', icon: <FaLinkedin />, url: 'https://linkedin.com/in/yourusername' },
      { name: 'Twitter', icon: <FaTwitter />, url: 'https://twitter.com/yourusername' },
      { name: 'Email', icon: <FaEnvelope />, url: 'mailto:will@will-pike.com' }
    ]
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">
              <span>Will</span>
              <span className="accent">Pike</span>
            </h3>
            <p className="footer-description">
              Full Stack Developer passionate about building innovative 
              solutions and creating exceptional digital experiences.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              {footerLinks.navigation.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    smooth={true}
                    duration={500}
                    offset={-80}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Connect</h4>
            <div className="footer-social">
              {footerLinks.social.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith('http') ? '_blank' : '_self'}
                  rel={social.url.startsWith('http') ? 'noopener noreferrer' : ''}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <p className="footer-email">
              <FaEnvelope />
              will@will-pike.com
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Will Pike. All rights reserved.
          </p>
          <p className="footer-made">
            Made with <FaHeart className="heart-icon" /> and React
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
