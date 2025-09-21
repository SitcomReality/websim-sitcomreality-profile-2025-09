import { WebsimAPI } from './api.js';
import { ProjectManager } from './projects.js';
import { UIComponents } from './components.js';
import { AnimationController } from './animations.js';

class SitcomRealityProfile {
    constructor() {
        this.api = new WebsimAPI();
        this.projectManager = new ProjectManager();
        this.animations = new AnimationController();
        this.currentView = 'gallery';
        this.currentTag = 'all';
        this.projects = [];
        
        this.init();
    }

    async init() {
        this.showLoading();
        await this.loadUserData();
        await this.loadProjects();
        this.setupEventListeners();
        this.animations.initializeHoverEffects();
        this.hideLoading();
    }

    async loadUserData() {
        try {
            const user = await this.api.getUser();
            if (user) {
                const stats = await this.api.getUserStats(user.username);
                UIComponents.updateStats(stats);
            }
        } catch (error) {
            console.error('Error loading user data:', error);
        }
    }

    async loadProjects() {
        try {
            const user = await this.api.getUser();
            if (!user) return;

            const apiProjects = await this.api.getUserProjects(user.username);
            this.projects = this.projectManager.mergeWithAPIData(apiProjects);
            this.renderProjects();
        } catch (error) {
            console.error('Error loading projects:', error);
            this.showError('Failed to load projects');
        }
    }

    renderProjects() {
        const grid = document.getElementById('projects-grid');
        const filteredProjects = this.projectManager.filterProjects(
            this.projects, 
            this.currentTag
        );

        grid.innerHTML = '';
        
        if (filteredProjects.length === 0) {
            grid.appendChild(UIComponents.createEmptyState());
            return;
        }

        // Show featured projects prominently if on 'all' or 'featured' view
        if (this.currentTag === 'all' || this.currentTag === 'featured') {
            this.updateCarnivelBanner(filteredProjects);
        }

        const elements = filteredProjects.map(project => {
            const element = UIComponents.createProjectCard(project, this.currentView);
            this.animations.observeElement(element);
            return element;
        });

        elements.forEach(element => grid.appendChild(element));
        this.animations.staggerAnimation(elements, 50);
    }

    updateCarnivelBanner(projects) {
        const banner = document.getElementById('carnival-banner');
        const featuredCount = projects.filter(p => p.featured).length;
        
        if (featuredCount > 0) {
            banner.style.display = 'block';
            const h2 = banner.querySelector('h2');
            const p = banner.querySelector('p');
            
            h2.textContent = `Behold! ${featuredCount} Featured Digital Wonders!`;
            p.textContent = 'The finest specimens of organized chaos await your exploration!';
        } else if (this.currentTag === 'all') {
            banner.style.display = 'block';
        } else {
            banner.style.display = 'none';
        }
    }

    setupEventListeners() {
        // Tag filtering
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('tag-btn')) {
                this.handleTagFilter(e.target);
            } else if (e.target.classList.contains('view-btn')) {
                this.handleViewChange(e.target);
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case '1':
                        e.preventDefault();
                        this.setFilter('all');
                        break;
                    case '2':
                        e.preventDefault();
                        this.setFilter('featured');
                        break;
                    case 'g':
                        e.preventDefault();
                        this.setView('gallery');
                        break;
                    case 'l':
                        e.preventDefault();
                        this.setView('list');
                        break;
                }
            }
        });
    }

    handleTagFilter(button) {
        document.querySelectorAll('.tag-btn').forEach(btn => 
            btn.classList.remove('active')
        );
        button.classList.add('active');
        
        this.currentTag = button.dataset.tag;
        this.renderProjects();
    }

    handleViewChange(button) {
        document.querySelectorAll('.view-btn').forEach(btn => 
            btn.classList.remove('active')
        );
        button.classList.add('active');
        
        this.currentView = button.dataset.view;
        const grid = document.getElementById('projects-grid');
        grid.className = `projects-grid ${this.currentView}-view`;
        this.renderProjects();
    }

    setFilter(tag) {
        const button = document.querySelector(`[data-tag="${tag}"]`);
        if (button) this.handleTagFilter(button);
    }

    setView(view) {
        const button = document.querySelector(`[data-view="${view}"]`);
        if (button) this.handleViewChange(button);
    }

    showLoading() {
        const loadingState = document.getElementById('loading-state');
        loadingState.classList.add('active');
    }

    hideLoading() {
        const loadingState = document.getElementById('loading-state');
        loadingState.classList.remove('active');
    }

    showError(message) {
        const grid = document.getElementById('projects-grid');
        grid.innerHTML = '';
        grid.appendChild(UIComponents.createEmptyState('Error', message));
    }

    // Future methods for adding projects
    addFeaturedProject(projectId, tags = []) {
        this.projectManager.addProject(projectId, {
            tags,
            featured: true
        });
        this.renderProjects();
    }

    addProject(projectId, metadata) {
        this.projectManager.addProject(projectId, metadata);
        this.renderProjects();
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.sitcomReality = new SitcomRealityProfile();
});

