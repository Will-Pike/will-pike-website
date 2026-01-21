# Quick Start Guide

## 🚀 Get Your Portfolio Running in 5 Minutes

### Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm run install-all
```

This installs all dependencies for both the backend and frontend.

### Step 2: Configure Email (For Contact Form)

1. Open the `.env` file in the root directory
2. Update these values:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-specific-password
EMAIL_TO=will@will-pike.com
```

**To get Gmail app password:**
1. Go to Google Account settings
2. Enable 2-Factor Authentication
3. Go to Security → App passwords
4. Generate new app password
5. Use that password in EMAIL_PASS

### Step 3: Customize Your Content

#### Update Personal Info:
- **Name & Title**: `client/src/components/Hero/Hero.js` (lines 32-52)
- **About Me**: `client/src/components/About/About.js` (lines 35-50)
- **Social Links**: `client/src/components/Hero/Hero.js` (lines 71-79)

#### Update Experience:
Edit `client/src/components/Experience/Experience.js` (lines 10-50)

```javascript
const experiences = [
  {
    id: 1,
    title: 'Your Job Title',
    company: 'Company Name',
    location: 'Location',
    period: '2023 - Present',
    description: [
      'What you did',
      'Another achievement'
    ],
    technologies: ['React', 'Node.js']
  }
];
```

#### Update Skills:
Edit `client/src/components/Skills/Skills.js` (lines 14-40)

#### Update Projects:
Edit `server/routes/projects.js` (lines 5-30) for backend data

### Step 4: Add Your Photo (Optional)

1. Add your professional photo to: `client/public/images/profile.jpg`
2. Update `client/src/components/About/About.js` around line 55

Replace the placeholder div with:
```javascript
<img src="/images/profile.jpg" alt="Will Pike" />
```

### Step 5: Run Development Server

```bash
npm run dev
```

This starts:
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

Your portfolio will automatically open in your browser! 🎉

---

## 📝 Customization Checklist

Before deploying, make sure to update:

- [ ] Hero section name and title
- [ ] About me description
- [ ] Skills list with your technologies
- [ ] Work experience entries
- [ ] Projects (add your real projects)
- [ ] Social media links (GitHub, LinkedIn, etc.)
- [ ] Email configuration for contact form
- [ ] Professional photo
- [ ] Resume PDF
- [ ] Favicon (in `client/public/`)
- [ ] Meta tags in `client/public/index.html`

---

## 🎨 Color Customization

Want to change colors? Edit `client/src/index.css` (lines 5-15):

```css
:root {
  --primary-color: #2563eb;      /* Main blue color */
  --primary-dark: #1e40af;       /* Darker blue */
  --secondary-color: #8b5cf6;    /* Purple accent */
  --accent-color: #06b6d4;       /* Cyan accent */
}
```

Try these color schemes:

**Green Tech:**
```css
--primary-color: #10b981;
--secondary-color: #059669;
```

**Purple Modern:**
```css
--primary-color: #8b5cf6;
--secondary-color: #7c3aed;
```

**Orange Creative:**
```css
--primary-color: #f59e0b;
--secondary-color: #d97706;
```

---

## 📁 File Structure Reference

```
Key Files to Edit:
├── client/src/components/
│   ├── Hero/Hero.js           ← Your name, title, intro
│   ├── About/About.js         ← About me section
│   ├── Skills/Skills.js       ← Your skills
│   ├── Experience/Experience.js  ← Work history
│   ├── Projects/Projects.js   ← Your projects
│   └── Contact/Contact.js     ← Contact info
├── server/routes/
│   └── projects.js            ← Backend project data
├── .env                       ← Email configuration
└── client/public/
    └── Will_Pike_Resume_2026.pdf  ← Your resume
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
npx kill-port 5000

# Kill process on port 3000
npx kill-port 3000
```

### Contact Form Not Sending
1. Check `.env` file has correct email credentials
2. Make sure backend is running on port 5000
3. Check browser console for errors

### Changes Not Showing
1. Stop servers (Ctrl+C)
2. Clear cache: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
3. Restart: `npm run dev`

### Dependencies Error
```bash
# Clear node_modules and reinstall
rm -rf node_modules client/node_modules
npm run install-all
```

---

## 🚀 Ready to Deploy?

Once you're happy with your portfolio:

1. **Test Everything**
   - All links work
   - Contact form sends emails
   - Mobile responsive
   - All sections have your info

2. **Build for Production**
   ```bash
   npm run build
   ```

3. **Deploy to AWS**
   - See `AWS_DEPLOYMENT.md` for detailed instructions
   - Recommended: Start with AWS Amplify (easiest)

---

## 💡 Tips for Success

1. **Keep Content Concise**: Quality > Quantity
2. **Use Real Projects**: Show actual work you've done
3. **Professional Photo**: Use a high-quality, professional headshot
4. **Test on Mobile**: 60% of web traffic is mobile
5. **Update Regularly**: Keep skills and projects current
6. **SEO Matters**: Update meta tags in `index.html`
7. **Performance**: Optimize images before adding
8. **Analytics**: Add Google Analytics after deployment

---

## 📧 Need Help?

Check these resources:
- README.md - Full documentation
- AWS_DEPLOYMENT.md - Deployment guide
- GitHub Issues - Report bugs

---

## 🎯 Next Steps

1. Customize all content
2. Test locally
3. Push to GitHub
4. Deploy to AWS
5. Connect custom domain
6. Add to resume and LinkedIn
7. Share with potential employers!

Good luck with your job search! 🎉
