// Configuration - Update these values with your GitHub username
const GITHUB_USERNAME = 'rqz123'; // Replace with your GitHub username
const MAX_REPOS = 12; // Maximum number of repositories to display

// Language colors for visual indicators
const LANGUAGE_COLORS = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    Python: '#3572A5',
    Java: '#b07219',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Ruby: '#701516',
    Go: '#00ADD8',
    Rust: '#dea584',
    PHP: '#4F5D95',
    Swift: '#ffac45',
    Kotlin: '#A97BFF',
    'C++': '#f34b7d',
    C: '#555555',
    Shell: '#89e051',
    Dart: '#00B4AB',
    Vue: '#41b883',
    React: '#61dafb',
};

// State management
let allRepos = [];
let currentFilter = 'all';

// Initialize the application
async function init() {
    try {
        await loadGitHubData();
        setupEventListeners();
    } catch (error) {
        console.error('Error initializing app:', error);
        showError('Failed to load GitHub data. Please check your username in script.js');
    }
}

// Fetch data from GitHub API
async function loadGitHubData() {
    try {
        // Fetch user profile
        const userResponse = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
        if (!userResponse.ok) throw new Error('User not found');
        const userData = await userResponse.json();
        
        // Update profile information
        updateProfile(userData);
        
        // Fetch repositories
        const reposResponse = await fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
        );
        if (!reposResponse.ok) throw new Error('Failed to fetch repositories');
        const reposData = await reposResponse.json();
        
        // Process and store repositories
        allRepos = reposData
            .filter(repo => !repo.fork) // Exclude forked repos
            .sort((a, b) => b.stargazers_count - a.stargazers_count)
            .slice(0, MAX_REPOS);
        
        // Display repositories
        displayProjects(allRepos);
        
    } catch (error) {
        console.error('Error loading GitHub data:', error);
        throw error;
    }
}

// Update profile section with user data
function updateProfile(userData) {
    // Update stats
    document.getElementById('repo-count').textContent = userData.public_repos;
    document.getElementById('followers-count').textContent = userData.followers;
    document.getElementById('following-count').textContent = userData.following;
    
    // Update avatar
    if (userData.avatar_url) {
        const avatarImg = document.getElementById('github-avatar');
        const avatarFallback = document.querySelector('.avatar-fallback');
        
        avatarImg.src = userData.avatar_url;
        avatarImg.style.display = 'block';
        if (avatarFallback) {
            avatarFallback.style.display = 'none';
        }
    }
    
    // Update name in title if available
    if (userData.name) {
        const titleElement = document.querySelector('.intro-title .highlight');
        if (titleElement) {
            titleElement.textContent = userData.name;
        }
    }
    
    // Update nav brand if available
    if (userData.name || userData.login) {
        const navBrand = document.querySelector('.nav-brand a');
        if (navBrand) {
            navBrand.textContent = userData.name || userData.login;
        }
    }
    
    // Update GitHub links
    document.querySelectorAll('a[href*="github.com/yourusername"]').forEach(link => {
        link.href = link.href.replace('yourusername', GITHUB_USERNAME);
    });
}

// Display projects in the grid
function displayProjects(repos) {
    const container = document.getElementById('projects-container');
    
    if (repos.length === 0) {
        container.innerHTML = `
            <div class="loading">
                <p>No repositories found</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = repos.map(repo => createProjectCard(repo)).join('');
}

// Create a project card HTML
function createProjectCard(repo) {
    const language = repo.language || 'Unknown';
    const languageColor = LANGUAGE_COLORS[language] || '#666666';
    const description = repo.description || 'No description available';
    const stars = repo.stargazers_count || 0;
    const forks = repo.forks_count || 0;
    const lastUpdated = new Date(repo.updated_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
    
    return `
        <div class="project-card" data-language="${language.toLowerCase()}" data-stars="${stars}">
            <div class="project-header">
                <svg class="project-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
                <div class="project-title">
                    <h3>
                        <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
                            ${repo.name}
                        </a>
                    </h3>
                </div>
                <span class="project-visibility">${repo.private ? 'Private' : 'Public'}</span>
            </div>
            
            <p class="project-description">${description}</p>
            
            <div class="project-meta">
                ${language !== 'Unknown' ? `
                    <div class="meta-item">
                        <span class="language-dot" style="background-color: ${languageColor};"></span>
                        <span>${language}</span>
                    </div>
                ` : ''}
                ${stars > 0 ? `
                    <div class="meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z"/>
                        </svg>
                        <span>${stars}</span>
                    </div>
                ` : ''}
                ${forks > 0 ? `
                    <div class="meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h1.5v2.128a2.251 2.251 0 101.5 0V8.5h1.5a2.25 2.25 0 002.25-2.25v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878zm3.75 7.378a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm3-8.75a.75.75 0 100-1.5.75.75 0 000 1.5z"/>
                        </svg>
                        <span>${forks}</span>
                    </div>
                ` : ''}
            </div>
            
            <div class="project-footer">
                <span style="font-size: 0.75rem; color: var(--text-secondary);">
                    Updated ${lastUpdated}
                </span>
                <div class="project-links">
                    <a href="${repo.html_url}" class="project-link" target="_blank" rel="noopener noreferrer">
                        View Code
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M3.75 2a.75.75 0 01.75.75v7.5a.75.75 0 01-1.5 0v-7.5A.75.75 0 013.75 2zm8.5 0a.75.75 0 01.75.75v7.5a.75.75 0 01-1.5 0v-7.5a.75.75 0 01.75-.75zm-8.5 11a.75.75 0 01.75.75v.5a.75.75 0 01-1.5 0v-.5a.75.75 0 01.75-.75zm8.5 0a.75.75 0 01.75.75v.5a.75.75 0 01-1.5 0v-.5a.75.75 0 01.75-.75z"/>
                        </svg>
                    </a>
                    ${repo.homepage ? `
                        <a href="${repo.homepage}" class="project-link" target="_blank" rel="noopener noreferrer">
                            Live Demo
                            <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                                <path d="M3.75 2A1.75 1.75 0 002 3.75v8.5c0 .966.784 1.75 1.75 1.75h8.5A1.75 1.75 0 0014 12.25v-3.5a.75.75 0 00-1.5 0v3.5a.25.25 0 01-.25.25h-8.5a.25.25 0 01-.25-.25v-8.5a.25.25 0 01.25-.25h3.5a.75.75 0 000-1.5h-3.5z"/>
                                <path d="M10.75 2a.75.75 0 000 1.5h1.69L8.22 7.72a.75.75 0 101.06 1.06l4.22-4.22v1.69a.75.75 0 001.5 0V2h-4.25z"/>
                            </svg>
                        </a>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Apply filter
            currentFilter = btn.dataset.filter;
            filterProjects(currentFilter);
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Filter projects based on selection
function filterProjects(filter) {
    let filteredRepos = [...allRepos];
    
    switch (filter) {
        case 'pinned':
            // Show repos with most stars (simulating pinned repos)
            filteredRepos = filteredRepos
                .filter(repo => repo.stargazers_count > 0)
                .sort((a, b) => b.stargazers_count - a.stargazers_count)
                .slice(0, 6);
            break;
        case 'popular':
            // Show repos with most activity (stars + forks)
            filteredRepos = filteredRepos
                .sort((a, b) => {
                    const aScore = a.stargazers_count + a.forks_count;
                    const bScore = b.stargazers_count + b.forks_count;
                    return bScore - aScore;
                })
                .slice(0, 9);
            break;
        case 'all':
        default:
            // Show all repos
            break;
    }
    
    displayProjects(filteredRepos);
}

// Show error message
function showError(message) {
    const container = document.getElementById('projects-container');
    container.innerHTML = `
        <div class="loading">
            <p style="color: #ef4444;">${message}</p>
        </div>
    `;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
