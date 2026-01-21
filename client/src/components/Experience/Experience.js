import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiOfficeBuilding, HiCalendar } from 'react-icons/hi';
import './Experience.css';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const experiences = [
    {
      id: 1,
      title: 'Software Product Manager',
      company: 'TriggerPoint Media',
      location: 'Austin, TX',
      period: 'December 2022 - Present',
      description: [
        'Created PCI-compliant payment integration solutions for both online and in-person card-present transactions',
        'Launched new product enabling businesses to monetize digital marketing strategies',
        'Managed software conversion, increasing active locations from 800 to 3000+',
        'Facilitated merger between software platforms following acquisition, optimizing workflows and efficiency',
        'Performed in-depth data analysis to weigh financial impacts of proposed products and solutions'
      ],
      technologies: ['Payment Processing', 'Product Management', 'JIRA', 'AWS', 'Data Analysis']
    },
    {
      id: 2,
      title: 'Software Product Manager',
      company: 'Digital Touch Systems',
      location: 'Austin, TX',
      period: 'September 2015 - December 2022',
      description: [
        'Launched digital signage platform deployed at 800+ locations with 10,000+ displays',
        'Launched digital menu and ordering system used by restaurants including Subway',
        'Increased software revenue 100x from $30,000 to $3,000,000 annually',
        'Managed and mentored Development, Support, and Client Relations teams',
        'Generated data visualizations to inform product decisions and development roadmap'
      ],
      technologies: ['React', 'Node.js', 'Python', 'Product Management', 'Team Leadership']
    },
    {
      id: 3,
      title: 'Programming Engineer',
      company: 'Visual Innovations',
      location: 'Austin, TX',
      period: 'November 2014 - December 2017',
      description: [
        'Conceptualized and created hardware solutions for Audio-Visual installations',
        'Programmed control systems to interact with AV hardware',
        'Designed touchscreen user interfaces for AV control systems',
        'Produced CAD drawings to diagram AV solutions'
      ],
      technologies: ['Programming', 'UI/UX Design', 'CAD', 'System Integration']
    },
    {
      id: 4,
      title: 'QA Engineer Associate',
      company: 'Digital Touch Systems',
      location: 'Austin, TX',
      period: 'September 2014 - September 2015',
      description: [
        'Tested new software features for quality and ease of use',
        'Improved concept and functionality of digital menu ordering system',
        'Utilized service industry experience to enhance user experience'
      ],
      technologies: ['Quality Assurance', 'Testing', 'User Experience']
    }
  ];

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
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Work Experience
        </motion.h2>

        <motion.div
          ref={ref}
          className="experience-timeline"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="experience-item"
              variants={itemVariants}
            >
              <div className="timeline-dot"></div>
              <div className="experience-content">
                <div className="experience-header">
                  <div>
                    <h3 className="experience-title">{exp.title}</h3>
                    <div className="experience-meta">
                      <span className="company">
                        <HiOfficeBuilding />
                        {exp.company}
                      </span>
                      <span className="location">{exp.location}</span>
                    </div>
                  </div>
                  <div className="experience-period">
                    <HiCalendar />
                    {exp.period}
                  </div>
                </div>

                <ul className="experience-description">
                  {exp.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                <div className="experience-technologies">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
