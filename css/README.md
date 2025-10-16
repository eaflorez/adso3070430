# CSS Mastery Tutorial Platform

An interactive, comprehensive web application for learning CSS through hands-on tutorials. Built with vanilla HTML, CSS, and JavaScript for optimal performance and accessibility.

## 🚀 Features

- **Progressive Learning Path**: Four difficulty levels from Beginner to Expert
- **Interactive Code Examples**: Copy code snippets and see live previews
- **Real-Time Code Editor**: Edit CSS directly in the browser
- **Progress Tracking**: Mark sections as complete with localStorage
- **Dark/Light Theme Toggle**: Customizable user experience
- **Responsive Design**: Mobile-first approach with hamburger navigation
- **Accessibility First**: ARIA labels, focus indicators, and high contrast support
- **Performance Optimized**: Minimal dependencies, efficient CSS

## 📁 Project Structure

```
css-tutorial-platform/
├── index.html              # Main dashboard
├── beginner.html           # Beginner level tutorials
├── intermediate.html       # Intermediate level tutorials
├── advanced.html           # Advanced level tutorials
├── expert.html             # Expert level tutorials
├── styles.css              # Global styles with CSS variables
├── script.js               # Core JavaScript functionality
└── README.md               # This file
```

## 🛠️ Setup Instructions

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser

### Installation
1. **Clone or Download** the project files
2. **Open `index.html`** in your web browser
3. **Start Learning!** Navigate through the levels using the menu

### Local Development
For development with live reloading:
```bash
# If using a local server (optional)
python -m http.server 8000
# Then visit http://localhost:8000
```

## 🎯 Tutorial Levels

### Beginner
- CSS Selectors (type, class, ID)
- Basic Properties (color, background, font-size)
- Box Model (margin, padding, border)

### Intermediate
- Pseudo-classes (:hover, :nth-child)
- Combinators (>, +, ~)
- Flexbox Layout
- Transitions & Transforms

### Advanced
- CSS Grid
- Media Queries & Responsive Design
- Custom Properties (CSS Variables)
- Keyframe Animations

### Expert
- CSS-in-JS Concepts
- Performance Optimizations
- Preprocessor Integration (SCSS/Sass)

## 🔧 Dependencies

### External Libraries (Optional)
- **Google Fonts**: Roboto font family
- **Prism.js**: Syntax highlighting (can be added for better code display)

### Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🚀 Deployment

### GitHub Pages
1. Push your code to a GitHub repository
2. Go to Settings > Pages
3. Select "main" branch as source
4. Your site will be live at `https://yourusername.github.io/repository-name`

### Netlify
1. Connect your GitHub repository to Netlify
2. Deploy automatically on push
3. Custom domain support included

### Other Platforms
- **Vercel**: Drag & drop deployment
- **Surge**: `surge .` for instant deployment
- **Firebase Hosting**: `firebase deploy`

## 🎨 Customization

### Theming
Modify CSS variables in `:root` for custom colors:
```css
:root {
    --primary-color: #your-color;
    --font-family: 'Your Font', sans-serif;
}
```

### Adding New Levels
1. Create `newlevel.html` following the existing structure
2. Add navigation link in all HTML files
3. Update `styles.css` with level-specific styles
4. Add content sections with interactive examples

## 🧪 Testing

### Manual Testing Checklist
- [ ] Responsive design on mobile/tablet/desktop
- [ ] Theme toggle functionality
- [ ] Code copying works
- [ ] Progress tracking persists
- [ ] Navigation menu toggles on mobile
- [ ] All interactive buttons work
- [ ] Accessibility: keyboard navigation, screen readers

### Cross-Browser Testing
Test on multiple browsers and devices to ensure compatibility.

## 📊 Performance

### Optimization Features
- CSS Variables for reduced file size
- Minimal JavaScript (no heavy frameworks)
- Efficient selectors and animations
- Lazy loading ready (can be added)
- Compressed assets (recommended for production)

### Performance Tips
- Minify CSS/JS for production
- Use WebP images if adding images
- Implement caching headers on server
- Monitor with Lighthouse

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Google Fonts for typography
- MDN Web Docs for CSS reference
- Open source community for inspiration

## 📞 Support

For questions or issues:
- Open an issue on GitHub
- Check the browser console for errors
- Ensure JavaScript is enabled

---

**Happy Learning! 🎉**

Master CSS one concept at a time with interactive examples and real-time feedback.