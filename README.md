# Will Pike Portfolio

A modern, professional portfolio website showcasing skills, experience, and projects.

## 🚀 Features

- **Modern SPA Design** - Built with React for smooth, dynamic user experience
- **Responsive Layout** - Fully responsive design that works on all devices
- **Smooth Animations** - Beautiful scroll animations using Framer Motion and AOS
- **Contact Form** - Functional contact form with email integration
- **Projects API** - Node.js backend for managing projects
- **Professional UI** - Clean, modern design with gradient effects and smooth transitions

## 🛠️ Tech Stack

### Frontend
- React 18
- Framer Motion (animations)
- React Scroll (smooth scrolling)
- React Icons
- Axios (API calls)

### Backend
- Node.js
- Express
- Nodemailer (email functionality)
- CORS, Helmet (security)
- Rate limiting

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   cd will-pike
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Configure environment variables**
   - Copy `.env.example` to `.env`
   - Update with your email credentials and settings
   ```bash
   cp .env.example .env
   ```

4. **Run development servers**
   ```bash
   npm run dev
   ```
   This will start:
   - Backend server on `http://localhost:5000`
   - Frontend React app on `http://localhost:3000`

## 📧 Email Configuration

To enable the contact form:

1. Use Gmail (or another email service)
2. Enable 2-factor authentication
3. Generate an app-specific password
4. Update `.env`:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-specific-password
   EMAIL_TO=where-you-want-to-receive-emails@example.com
   ```

## 🎨 Customization

### Update Personal Information

1. **Hero Section** - Edit `client/src/components/Hero/Hero.js`
2. **About Section** - Edit `client/src/components/About/About.js`
3. **Skills** - Update skills array in `client/src/components/Skills/Skills.js`
4. **Experience** - Update experiences in `client/src/components/Experience/Experience.js`
5. **Projects** - Update projects in `server/routes/projects.js` or `client/src/components/Projects/Projects.js`

### Add Your Resume

1. Replace `Will_Pike_Resume_2026.pdf` in the root directory
2. Update the resume link in:
   - `client/src/components/Hero/Hero.js`
   - `client/src/components/Contact/Contact.js`

### Add Your Photo

1. Add your professional photo to `client/public/images/profile.jpg`
2. Update the About component to use the image

### Social Media Links

Update your social media URLs in:
- `client/src/components/Hero/Hero.js`
- `client/src/components/Footer/Footer.js`

## 🏗️ Production Build

1. **Build the React app**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

## ☁️ AWS Deployment Options

### Option 1: AWS Amplify (Easiest)
- Push to GitHub
- Connect repository to AWS Amplify
- Automatic deployment and hosting

### Option 2: EC2 + Node.js
- Launch EC2 instance
- Install Node.js and dependencies
- Use PM2 for process management
- Configure Nginx as reverse proxy

### Option 3: S3 + CloudFront (Frontend) + Lambda (Backend)
- Build frontend and upload to S3
- Configure CloudFront distribution
- Deploy backend as Lambda functions with API Gateway

### Option 4: Elastic Beanstalk
- Create Elastic Beanstalk application
- Deploy both frontend and backend together
- Automatic scaling and load balancing

## 📁 Project Structure

```
will-pike/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar/
│   │   │   ├── Hero/
│   │   │   ├── About/
│   │   │   ├── Skills/
│   │   │   ├── Experience/
│   │   │   ├── Projects/
│   │   │   ├── Contact/
│   │   │   ├── Footer/
│   │   │   └── ScrollToTop/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── server/                 # Node.js backend
│   ├── routes/
│   │   ├── contact.js
│   │   └── projects.js
│   └── index.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🎯 Features to Add (Future)

- [ ] Blog section with CMS integration
- [ ] Dark/Light theme toggle
- [ ] Multi-language support
- [ ] Admin dashboard for managing projects
- [ ] Analytics integration (Google Analytics)
- [ ] SEO optimization with meta tags
- [ ] Progressive Web App (PWA) features
- [ ] Testimonials section
- [ ] GitHub activity integration

## 📝 License

MIT License - Feel free to use this for your own portfolio!

## 🤝 Contributing

This is a personal portfolio project, but suggestions and feedback are welcome!

## 📧 Contact

Will Pike - will@will-pike.com

Portfolio: [will-pike.com](https://will-pike.com)
