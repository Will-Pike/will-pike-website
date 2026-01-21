# Image Guidelines

## Directory Structure

```
client/public/images/
├── profile.jpg          # Your professional headshot (recommended: 400x400px)
├── favicon.ico          # Browser tab icon (32x32px)
├── logo192.png          # PWA icon (192x192px)
├── logo512.png          # PWA icon (512x512px)
└── projects/
    ├── project1.jpg     # Project screenshots
    ├── project2.jpg
    └── project3.jpg
```

## Image Specifications

### Profile Photo
- **Size**: 400x400px (square)
- **Format**: JPG or PNG
- **File size**: < 200KB
- **Tips**: 
  - Professional headshot
  - Good lighting
  - Plain background
  - Business casual attire
  - Genuine smile

### Project Screenshots
- **Size**: 1200x800px (3:2 ratio)
- **Format**: JPG (for photos) or PNG (for screenshots)
- **File size**: < 300KB each
- **Tips**:
  - Show the most interesting/important part of the project
  - Use high-resolution screenshots
  - Consider adding device mockups (laptop/phone frames)
  - Ensure text is readable

### Favicon
- **Size**: 32x32px or 64x64px
- **Format**: ICO or PNG
- **Tips**:
  - Simple design (like initials "WP")
  - High contrast
  - Recognizable at small size

### PWA Icons (logo192.png, logo512.png)
- **Sizes**: 192x192px and 512x512px
- **Format**: PNG with transparency
- **Tips**:
  - Same design as favicon but larger
  - Square with some padding
  - Solid background or transparency

## Image Optimization

Before adding images, optimize them:

### Online Tools
- **TinyPNG**: https://tinypng.com/ (PNG/JPG compression)
- **Squoosh**: https://squoosh.app/ (Google's image optimizer)
- **Compressor.io**: https://compressor.io/

### Command Line (Optional)
```bash
# Install ImageMagick
# Windows: choco install imagemagick
# Mac: brew install imagemagick

# Resize and optimize
magick profile-original.jpg -resize 400x400^ -gravity center -extent 400x400 -quality 85 profile.jpg

# Bulk optimize projects folder
magick mogrify -resize 1200x800^ -gravity center -extent 1200x800 -quality 85 projects/*.jpg
```

## Adding Images to Components

### Profile Photo in About Section

1. Add your photo to `client/public/images/profile.jpg`

2. Update `client/src/components/About/About.js`:

Replace the placeholder div (around line 55) with:
```javascript
<motion.div variants={itemVariants} className="about-image">
  <img 
    src="/images/profile.jpg" 
    alt="Will Pike - Full Stack Developer" 
  />
</motion.div>
```

3. Update CSS in `client/src/components/About/About.css`:
```css
.about-image img {
  width: 100%;
  max-width: 400px;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  object-fit: cover;
  aspect-ratio: 1;
}
```

### Project Images

1. Add project screenshots to `client/public/images/projects/`

2. Update `server/routes/projects.js`:
```javascript
{
  id: 1,
  title: 'Your Project',
  image: '/images/projects/project1.jpg',  // ← Update this
  // ... rest of project data
}
```

3. Update `client/src/components/Projects/Projects.js`:

Replace the placeholder (around line 140) with:
```javascript
<div className="project-image">
  {project.image ? (
    <img src={project.image} alt={project.title} />
  ) : (
    <div className="image-placeholder">
      <HiCode size={60} />
      <p>Project Screenshot</p>
    </div>
  )}
  {/* ... overlay code */}
</div>
```

4. Add CSS for project images:
```css
.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.project-card:hover .project-image img {
  transform: scale(1.05);
}
```

## Creating a Favicon

### Option 1: Use a Favicon Generator
1. Go to https://favicon.io/
2. Choose "Text" and enter "WP" or your initials
3. Select font and colors
4. Download and extract files
5. Copy `favicon.ico` to `client/public/`

### Option 2: Convert Existing Image
1. Use https://favicon.io/favicon-converter/
2. Upload your logo/photo
3. Download generated files
4. Copy to `client/public/`

## Free Resources

### Stock Photos (if needed)
- Unsplash: https://unsplash.com/
- Pexels: https://pexels.com/

### Mockup Generators
- Mockuper: https://mockuper.net/
- Smartmockups: https://smartmockups.com/
- Shots: https://shots.so/

### Icon Resources
- Heroicons: https://heroicons.com/ (already included in project)
- React Icons: https://react-icons.github.io/ (already included)

## Image Checklist

Before deploying:
- [ ] Professional profile photo added
- [ ] Profile photo optimized (< 200KB)
- [ ] All project screenshots added
- [ ] Project images optimized
- [ ] Favicon created and added
- [ ] PWA icons created (logo192.png, logo512.png)
- [ ] All images have descriptive alt text
- [ ] Images tested on different screen sizes
- [ ] Images load quickly

## Tips for Taking Screenshots

### For Web Projects
1. Use full-screen browser window
2. Hide browser chrome (F11 in most browsers)
3. Ensure responsive design looks good
4. Consider showing both desktop and mobile views
5. Use tools like:
   - **Screely**: https://screely.com/ (add browser frames)
   - **MockUPhone**: https://mockuphone.com/ (device mockups)

### For Code Projects
1. Use VS Code with nice theme
2. Show the most interesting/complex part
3. Ensure code is properly formatted
4. Consider using Carbon: https://carbon.now.sh/

Good luck with your images! 📸
