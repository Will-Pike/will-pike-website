import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { HiDownload, HiArrowDown } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-scroll';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <div className="container hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            className="hero-greeting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Hi, I'm
          </motion.p>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Will Pike
          </motion.h1>

          <div className="hero-title">
            <TypeAnimation
              sequence={[
                'Software Product Manager',
                2000,
                'Software Developer',
                2000,
                'Payment Solutions Expert',
                2000,
                'Vision-Driven Change Agent',
                2000,
              ]}
              wrapper="h2"
              speed={50}
              repeat={Infinity}
            />
          </div>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Vision-driven change agent with career-long record of business analysis, software development, 
            and product management success. Specialized in payment integrations and SaaS product development.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <Link to="contact" smooth={true} duration={500} offset={-80}>
              <button className="btn btn-primary">
                Get In Touch
                <HiArrowDown />
              </button>
            </Link>
            <a href="/Will_Pike_Resume_2026.pdf" download>
              <button className="btn btn-outline">
                Download Resume
                <HiDownload />
              </button>
            </a>
          </motion.div>

          <motion.div
            className="hero-social"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <a href="https://github.com/Will-Pike" target="_blank" rel="noopener noreferrer">
              <FaGithub size={24} />
            </a>
            <a href="https://www.linkedin.com/in/will-pike-6b97a413a/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin size={24} />
            </a>
            <a href="mailto:will@will-pike.com">
              <FaEnvelope size={24} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <Link to="about" smooth={true} duration={500} offset={-80}>
            <div className="scroll-arrow"></div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
