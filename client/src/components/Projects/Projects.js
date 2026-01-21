import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiExternalLink, HiCode } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';
import axios from 'axios';
import './Projects.css';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get('/api/projects');
        setProjects(response.data);
      } catch (error) {
        console.error('Error fetching projects:', error);
        // Fallback to static data if API fails
        setProjects(staticProjects);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const staticProjects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-featured e-commerce platform with shopping cart, payment integration, and admin dashboard. Built with modern technologies for optimal performance.',
      image: '/images/projects/ecommerce.jpg',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
      githubUrl: 'https://github.com/yourusername/project1',
      liveUrl: 'https://project1.com',
      featured: true,
      category: 'fullstack'
    },
    {
      id: 2,
      title: 'Task Management System',
      description: 'Collaborative task management application with real-time updates, team collaboration features, and analytics dashboard.',
      image: '/images/projects/taskmanager.jpg',
      technologies: ['React', 'Express', 'Socket.io', 'PostgreSQL'],
      githubUrl: 'https://github.com/yourusername/project2',
      liveUrl: 'https://project2.com',
      featured: true,
      category: 'fullstack'
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Interactive weather dashboard with beautiful data visualizations, location-based forecasts, and historical weather data.',
      image: '/images/projects/weather.jpg',
      technologies: ['React', 'Chart.js', 'OpenWeather API', 'Tailwind'],
      githubUrl: 'https://github.com/yourusername/project3',
      liveUrl: 'https://project3.com',
      featured: false,
      category: 'frontend'
    },
    {
      id: 4,
      title: 'REST API Service',
      description: 'Scalable RESTful API with authentication, rate limiting, and comprehensive documentation. Deployed on AWS with Docker.',
      image: '/images/projects/api.jpg',
      technologies: ['Node.js', 'Express', 'JWT', 'AWS', 'Docker'],
      githubUrl: 'https://github.com/yourusername/project4',
      liveUrl: '',
      featured: false,
      category: 'backend'
    }
  ];

  const filters = ['all', 'frontend', 'backend', 'fullstack'];

  const filteredProjects = filter === 'all' 
    ? (projects.length > 0 ? projects : staticProjects)
    : (projects.length > 0 ? projects : staticProjects).filter(p => p.category === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  if (loading) {
    return (
      <section id="projects" className="section projects">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="loading">
            <div className="loading-spinner"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Featured Projects
        </motion.h2>

        <motion.div 
          className="project-filters"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          {filters.map((filterOption) => (
            <button
              key={filterOption}
              className={`filter-btn ${filter === filterOption ? 'active' : ''}`}
              onClick={() => setFilter(filterOption)}
            >
              {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
            </button>
          ))}
        </motion.div>

        <motion.div
          ref={ref}
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="project-image">
                <div className="image-placeholder">
                  <HiCode size={60} />
                  <p>Project Screenshot</p>
                </div>
                <div className="project-overlay">
                  <div className="project-links">
                    {project.githubUrl && (
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <FaGithub size={24} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <HiExternalLink size={24} />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredProjects.length === 0 && (
          <p className="no-projects">No projects found for this filter.</p>
        )}
      </div>
    </section>
  );
};

export default Projects;
