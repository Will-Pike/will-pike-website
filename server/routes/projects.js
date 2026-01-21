const express = require('express');
const router = express.Router();

// Sample projects data (replace with database in production)
const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with React, Node.js, and MongoDB',
    image: '/images/projects/ecommerce.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    githubUrl: 'https://github.com/yourusername/project1',
    liveUrl: 'https://project1.com',
    featured: true
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Real-time task management application with collaborative features',
    image: '/images/projects/taskmanager.jpg',
    technologies: ['React', 'Express', 'Socket.io', 'PostgreSQL'],
    githubUrl: 'https://github.com/yourusername/project2',
    liveUrl: 'https://project2.com',
    featured: true
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'Interactive weather dashboard with data visualization',
    image: '/images/projects/weather.jpg',
    technologies: ['React', 'Chart.js', 'OpenWeather API'],
    githubUrl: 'https://github.com/yourusername/project3',
    liveUrl: 'https://project3.com',
    featured: false
  }
];

// GET /api/projects
router.get('/', (req, res) => {
  try {
    const { featured } = req.query;
    
    if (featured === 'true') {
      return res.json(projects.filter(p => p.featured));
    }
    
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// GET /api/projects/:id
router.get('/:id', (req, res) => {
  try {
    const project = projects.find(p => p.id === parseInt(req.params.id));
    
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    res.json(project);
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

module.exports = router;
