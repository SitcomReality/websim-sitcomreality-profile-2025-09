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
        this.currentOffset = 0;
        this.limit = 12;
        this.hasMore = true;
        this.isLoadingMore = false;
        
        this.init();
    }

    async init() {
        this.showLoading();
        const grid = document.getElementById('projects-grid');
        if (grid) grid.className = 'projects-grid gallery-view';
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
                this.setupFollowButton(user.username);
            }
        } catch (error) {
            console.error('Error loading user data:', error);
        }
    }

    setupFollowButton(username) {
        const followBtn = document.getElementById('follow-btn');
        if (!followBtn) return;

        // Check if user is already following
        this.checkIfFollowing(username).then(isFollowing => {
            if (isFollowing) {
                followBtn.classList.add('following');
                followBtn.querySelector('.follow-text').textContent = 'Following';
            }
        });

        followBtn.addEventListener('click', async () => {
            const isFollowing = followBtn.classList.contains('following');
            
            if (isFollowing) {
                await this.unfollowUser(username);
                followBtn.classList.remove('following');
                followBtn.querySelector('.follow-text').textContent = 'Follow';
            } else {
                await this.followUser(username);
                followBtn.classList.add('following');
                followBtn.querySelector('.follow-text').textContent = 'Following';
            }
        });
    }

    async checkIfFollowing(username) {
        // This would check if current user is following the profile owner
        // For now, return false as the actual implementation would require
        // checking the current user's following status
        return false;
    }

    async followUser(username) {
        // Implementation would depend on the actual API endpoint
        console.log(`Following ${username}`);
        // Example: await fetch(`/api/v1/users/${username}/follow`, { method: 'POST' });
    }

    async unfollowUser(username) {
        // Implementation would depend on the actual API endpoint
        console.log(`Unfollowing ${username}`);
        // Example: await fetch(`/api/v1/users/${username}/unfollow`, { method: 'POST' });
    }

    async loadProjects(loadMore = false) {
        if (this.isLoadingMore) return;

        try {
            const user = await this.api.getUser();
            if (!user) return;

            if (loadMore) {
                this.isLoadingMore = true;
                this.showLoadMoreLoading();
            }

            const { projects: apiProjects, hasMore } = await this.api.getUserProjects(
                user.username, 
                this.limit, 
                this.currentOffset
            );

            const newProjects = this.projectManager.mergeWithAPIData(apiProjects);
            
            // Get all project IDs that have metadata
            const allMetadataIds = Array.from(this.projectManager.projects.keys());
            const loadedProjectIds = new Set(newProjects.map(p => p.id));
            
            // Find missing projects that have metadata but weren't returned by API
            const missingProjectIds = allMetadataIds.filter(id => !loadedProjectIds.has(id));
            
            // Fetch missing projects individually
            const missingProjectsPromises = missingProjectIds.map(async (id) => {
                const projectData = await this.api.getProjectById(id);
                if (projectData) {
                    const metadata = this.projectManager.getProject(id) || {};
                    return {
                        ...projectData,
                        ...metadata,
                        tags: metadata.tags || [],
                        featured: metadata.featured || false
                    };
                }
                return null;
            });

            const missingProjects = (await Promise.all(missingProjectsPromises))
                .filter(project => project !== null);

            // Combine all projects
            const allProjects = [...newProjects, ...missingProjects];
            
            // Remove duplicates based on ID, keeping the API data when available
            const uniqueProjects = allProjects.reduce((acc, project) => {
                const existing = acc.find(p => p.id === project.id);
                if (!existing) {
                    acc.push(project);
                }
                return acc;
            }, []);

            if (loadMore) {
                // Filter out any projects that might already be loaded
                const existingIds = new Set(this.projects.map(p => p.id));
                const uniqueNewProjects = uniqueProjects.filter(project => !existingIds.has(project.id));
                
                this.projects = [...this.projects, ...uniqueNewProjects];
                this.currentOffset += uniqueNewProjects.length;
            } else {
                this.projects = uniqueProjects;
                this.currentOffset = uniqueProjects.length;
            }
            
            // Only show load more button if we got the full limit and hasMore is true
            this.hasMore = hasMore && apiProjects.length === this.limit;
            this.renderProjects();
            
            if (loadMore) {
                this.isLoadingMore = false;
                this.hideLoadMoreLoading();
            }
        } catch (error) {
            console.error('Error loading projects:', error);
            this.showError('Failed to load projects');
            if (loadMore) {
                this.isLoadingMore = false;
                this.hideLoadMoreLoading();
            }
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

        // Only show featured section when viewing "all" projects
        if (this.currentTag === 'all') {
            const featuredSection = UIComponents.createFeaturedSection(filteredProjects);
            if (featuredSection) {
                grid.appendChild(featuredSection);
            }
        }

        // For non-featured views, show all projects including featured ones
        const regularProjects = this.currentTag === 'all' 
            ? filteredProjects.filter(p => !p.featured)
            : filteredProjects;

        const elements = regularProjects.map(project => {
            const element = UIComponents.createProjectCard(project, this.currentView);
            this.animations.observeElement(element);
            return element;
        });

        elements.forEach(element => grid.appendChild(element));
        this.animations.staggerAnimation(elements, 50);

        if (this.hasMore && regularProjects.length > 0) {
            this.addLoadMoreButton();
        }
    }

    addLoadMoreButton() {
        const grid = document.getElementById('projects-grid');
        const loadMoreBtn = document.createElement('div');
        loadMoreBtn.className = 'load-more-container';
        loadMoreBtn.innerHTML = `
            <button class="load-more-btn" id="load-more-btn">
                <span class="load-more-text">Load More Curiosities</span>
                <div class="load-more-spinner" style="display: none;"></div>
            </button>
        `;
        
        loadMoreBtn.querySelector('#load-more-btn').addEventListener('click', () => {
            this.loadProjects(true);
        });
        
        grid.appendChild(loadMoreBtn);
    }

    showLoadMoreLoading() {
        const btn = document.getElementById('load-more-btn');
        if (btn) {
            btn.querySelector('.load-more-text').style.display = 'none';
            btn.querySelector('.load-more-spinner').style.display = 'block';
            btn.disabled = true;
        }
    }

    hideLoadMoreLoading() {
        const btn = document.getElementById('load-more-btn');
        if (btn) {
            btn.querySelector('.load-more-text').style.display = 'block';
            btn.querySelector('.load-more-spinner').style.display = 'none';
            btn.disabled = false;
        }
    }

    updateCarnivelBanner(projects) {
        // Banner removed - method kept for future use
        return;
    }

    setupEventListeners() {
        // Tag filtering
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('tag-btn')) {
                this.handleTagFilter(e.target);
            } else if (e.target.classList.contains('view-btn')) {
                this.handleViewChange(e.target);
            } else if (e.target.id === 'more-tags-btn') {
                this.toggleMoreTags();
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

    toggleMoreTags() {
        const moreBtn = document.getElementById('more-tags-btn');
        const hiddenTags = document.querySelectorAll('.tag-btn[data-tag="Experiment"], .tag-btn[data-tag="Audio"], .tag-btn[data-tag="Info"]');
        
        hiddenTags.forEach(tag => {
            if (tag.style.display === 'none' || tag.style.display === '') {
                tag.style.display = 'inline-block';
                moreBtn.textContent = 'Less ▲';
            } else {
                tag.style.display = 'none';
                moreBtn.textContent = 'More ▼';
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