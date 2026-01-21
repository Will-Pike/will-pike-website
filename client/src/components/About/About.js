import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './About.css';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 variants={itemVariants} className="section-title">
            About Me
          </motion.h2>

          <div className="about-content">
            <motion.div variants={itemVariants} className="about-text">
              <p>
                I'm a <strong>Software Product Manager</strong> and developer with over 10 years of experience 
                in software development, product management, and business analysis. I specialize in creating 
                PCI-compliant payment integration solutions and launching innovative SaaS products that drive 
                business growth.
              </p>
              <p>
                Throughout my career, I've successfully managed end-to-end product development, from conceptualization 
                to launch, while collaborating cross-functionally with engineering teams, stakeholders, and clients. 
                My technical background enables me to bridge the gap between business strategy and software implementation, 
                delivering solutions that align with both user needs and organizational objectives.
              </p>
              <p>
                I'm an AWS Certified Solutions Architect with expertise in cloud infrastructure, full-stack development, 
                and data-driven decision making. I thrive in dynamic environments that demand innovation and reward 
                creative problem-solving.
              </p>

              <div className="about-highlights">
                <div className="highlight-item">
                  <h3 className="text-gradient">10+</h3>
                  <p>Years Experience</p>
                </div>
                <div className="highlight-item">
                  <h3 className="text-gradient">3000+</h3>
                  <p>Locations Deployed</p>
                </div>
                <div className="highlight-item">
                  <h3 className="text-gradient">100x</h3>
                  <p>Revenue Growth</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="about-image">
              <div className="image-placeholder">
                <div className="image-content">
                  <p>Your Professional Photo</p>
                  <span>Add your image in /public/images/profile.jpg</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
