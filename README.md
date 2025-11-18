# Personal Portfolio Website

A modern, responsive personal portfolio website that showcases your projects by integrating with the GitHub API. Built with vanilla HTML, CSS, and JavaScript.

## Features

- 🎨 Modern, clean design with smooth animations
- 📱 Fully responsive (mobile, tablet, desktop)
- 🔗 GitHub API integration to automatically display your repositories
- ⭐ Project filtering (All, Pinned, Popular)
- 🌈 Language-specific color coding
- 📊 Real-time GitHub stats (repos, followers, following)
- 🖼️ Automatic profile picture loading from GitHub
- 🎯 Smooth scrolling navigation
- ⚡ Fast and lightweight (no frameworks required)

## Quick Start

### 1. Clone or Download

Clone this repository or download the files to your local machine.

### 2. Configure Your GitHub Username

Open `script.js` and update the configuration at the top:

```javascript
const GITHUB_USERNAME = 'yourusername'; // Replace with your actual GitHub username
const MAX_REPOS = 12; // Adjust the number of repositories to display
```

### 3. Customize Your Information

#### Update `index.html`:

- Replace `"Your Name"` with your actual name
- Update the `intro-subtitle` with your title/role
- Modify the `intro-description` with your bio
- Update social media links in the footer
- Change the page title and meta description

#### Optional CSS Customization in `styles.css`:

```css
:root {
    --primary-color: #3b82f6;      /* Main brand color */
    --secondary-color: #8b5cf6;    /* Accent color */
    --text-primary: #1f2937;       /* Primary text color */
    --text-secondary: #6b7280;     /* Secondary text color */
}
```

### 4. Run Locally

Simply open `index.html` in your web browser, or use a local server:

#### Using Python:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Using Node.js:
```bash
npx http-server
```

#### Using VS Code:
Install the "Live Server" extension and click "Go Live"

Then navigate to `http://localhost:8000` (or the appropriate port)

## Deployment

### GitHub Pages

1. Create a new repository on GitHub
2. Push your code to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/yourusername.github.io.git
   git push -u origin main
   ```
3. Go to repository Settings → Pages
4. Select the main branch as the source
5. Your site will be live at `https://yourusername.github.io`

### Netlify

1. Go to [netlify.com](https://www.netlify.com/)
2. Drag and drop your project folder
3. Your site will be live instantly with a custom URL

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory
3. Follow the prompts
4. Your site will be deployed automatically

## Project Structure

```
personal-site/
├── index.html          # Main HTML structure
├── styles.css          # All styling and responsive design
├── script.js           # GitHub API integration and interactivity
└── README.md           # Documentation (this file)
```

## Customization Guide

### Adding More Sections

To add new sections (e.g., Skills, Experience), add them in `index.html`:

```html
<section id="skills" class="skills-section">
    <div class="container">
        <h2>Skills</h2>
        <!-- Your content here -->
    </div>
</section>
```

Add corresponding navigation links:

```html
<li><a href="#skills">Skills</a></li>
```

### Modifying the Projects Display

In `script.js`, adjust the `MAX_REPOS` constant or modify the `filterProjects` function to change how projects are displayed.

### Changing Colors and Fonts

Colors are defined in CSS variables in `styles.css`. The font is Google's Inter - you can change it by updating the Google Fonts link in `index.html`.

## GitHub API Rate Limits

The GitHub API allows 60 requests per hour for unauthenticated requests. For most personal sites, this is sufficient. If you need more:

1. Create a GitHub Personal Access Token
2. Add it to the fetch requests in `script.js`:
   ```javascript
   headers: {
       'Authorization': 'token YOUR_GITHUB_TOKEN'
   }
   ```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

This project is free to use for personal portfolios. Feel free to modify and customize it to your needs!

## Contributing

Feel free to submit issues or pull requests if you find bugs or have suggestions for improvements.

## Troubleshooting

### Projects Not Loading?
- Check the browser console for errors
- Verify your GitHub username is correct in `script.js`
- Make sure you have public repositories
- Check GitHub API rate limits

### Avatar Not Showing?
- Verify your GitHub profile has a profile picture set
- Check browser console for CORS errors

### Styling Issues?
- Clear your browser cache
- Make sure `styles.css` is in the same directory as `index.html`
- Check for CSS syntax errors in the browser console

## Credits

Built with ❤️ using:
- HTML5
- CSS3
- JavaScript (ES6+)
- GitHub API
- Google Fonts (Inter)

---

**Questions or feedback?** Feel free to reach out or open an issue!
