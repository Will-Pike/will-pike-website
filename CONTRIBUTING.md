# Contributing to Will Pike Portfolio

Thank you for your interest! This is a personal portfolio project, but I welcome suggestions and improvements.

## How to Contribute

### Reporting Bugs
If you find a bug, please open an issue with:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Screenshots (if applicable)

### Suggesting Enhancements
Open an issue with:
- Clear description of the enhancement
- Why it would be useful
- Example use case

### Pull Requests
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Development Guidelines

### Code Style
- Use ES6+ features
- Follow existing code formatting
- Add comments for complex logic
- Keep components modular and reusable

### Component Structure
```javascript
// Imports
import React from 'react';
import { motion } from 'framer-motion';
import './Component.css';

// Component
const Component = () => {
  // State and hooks
  // Event handlers
  // Return JSX
};

export default Component;
```

### CSS Guidelines
- Use CSS variables for colors
- Follow BEM naming if adding new styles
- Ensure responsive design (mobile-first)
- Test on multiple screen sizes

### Commit Messages
- Use clear, descriptive messages
- Format: `type: description`
- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`

Examples:
```
feat: add dark mode toggle
fix: resolve contact form validation issue
docs: update AWS deployment guide
```

## Testing
Before submitting:
- [ ] Test on Chrome, Firefox, Safari
- [ ] Test mobile responsiveness
- [ ] No console errors
- [ ] All links work
- [ ] Contact form functions properly

## Questions?
Feel free to open an issue for any questions!

Thank you for contributing! 🎉
