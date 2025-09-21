export class UIComponents {
    static createProjectCard(project, viewType = 'gallery') {
        if (viewType === 'list') {
            return this.createProjectListItem(project);
        }

        const card = document.createElement('div');
        card.className = `project-card ${project.featured ? 'featured' : ''}`;
        card.dataset.projectId = project.id;
        
        const tagsHTML = project.tags.map(tag => 
            `<span class="project-tag tag-${tag}">${tag}</span>`
        ).join('');

        card.innerHTML = `
            ${project.thumbnail ? `<div class="project-thumb"><img src="${project.thumbnail}" alt="${project.title}" loading="lazy" style="width:100%;height:100%;object-fit:cover;"></div>` : ''}
            <div class="project-header">
                <h3 class="project-title">${project.title}</h3>
            </div>
            <div class="project-tags">${tagsHTML}</div>
            <p class="project-description">${project.description || '—'}</p>
            <div class="project-stats">
                <div class="project-stat">
                    <span class="project-stat-icon">♥</span>
                    <span>${project.likes || 0}</span>
                </div>
                <div class="project-stat">
                    <span class="project-stat-icon">👁</span>
                    <span>${project.views || 0}</span>
                </div>
                <div class="project-stat">
                    <span class="project-stat-icon">💬</span>
                    <span>${project.comments || 0}</span>
                </div>
                <div class="project-stat">
                    <span class="project-stat-icon">📅</span>
                    <span>${this.formatDate(project.created_at)}</span>
                </div>
            </div>
        `;

        card.addEventListener('click', () => {
            window.open(`https://websim.com/p/${project.id}`, '_blank');
        });

        card.addEventListener('auxclick', (e) => {
            if (e.button === 1) { // Middle click
                e.preventDefault();
                window.open(`https://websim.com/p/${project.id}`, '_blank');
            }
        });

        return card;
    }

    static createProjectListItem(project) {
        const item = document.createElement('div');
        item.className = 'project-list-item';
        item.dataset.projectId = project.id;

        const tagsHTML = project.tags.slice(0, 3).map(tag => 
            `<span class="project-tag tag-${tag}">${tag}</span>`
        ).join('');

        item.innerHTML = `
            ${project.thumbnail ? `<img src="${project.thumbnail}" alt="${project.title}" loading="lazy" style="width:120px;height:80px;object-fit:cover;border-radius:8px;border:1px solid var(--accent-cyan)22;">` : ''}
            <div class="project-list-info">
                <h3 class="project-list-title">${project.title}</h3>
                <p class="project-list-description">${project.description || '—'}</p>
                <div class="project-tags">${tagsHTML}</div>
            </div>
            <div class="project-list-stats">
                <div class="project-stat">
                    <span>♥ ${project.likes || 0}</span>
                </div>
                <div class="project-stat">
                    <span>👁 ${project.views || 0}</span>
                </div>
                <div class="project-stat">
                    <span>💬 ${project.comments || 0}</span>
                </div>
            </div>
        `;

        item.addEventListener('click', () => {
            window.open(`https://websim.com/p/${project.id}`, '_blank');
        });

        item.addEventListener('auxclick', (e) => {
            if (e.button === 1) { // Middle click
                e.preventDefault();
                window.open(`https://websim.com/p/${project.id}`, '_blank');
            }
        });

        return item;
    }

    static createLoadingState(message = 'Loading...') {
        const loader = document.createElement('div');
        loader.className = 'loading-state active';
        loader.innerHTML = `
            <div class="loading-spinner"></div>
            <p>${message}</p>
        `;
        return loader;
    }

    static createEmptyState(message = 'No projects found', subtitle = 'Try adjusting your filters') {
        const empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.innerHTML = `
            <div class="empty-icon">🎭</div>
            <h3>${message}</h3>
            <p>${subtitle}</p>
        `;
        return empty;
    }

    static createFeaturedSection(projects) {
        const featuredSection = document.createElement('div');
        featuredSection.className = 'featured-section';
        
        const featuredProjects = projects.filter(p => p.featured);
        if (featuredProjects.length === 0) return null;

        const featuredHTML = `
            <div class="featured-grid">
                ${featuredProjects.map(project => this.createFeaturedCard(project)).join('')}
            </div>
        `;
        
        featuredSection.innerHTML = featuredHTML;

        // Add click handlers for featured cards
        featuredSection.querySelectorAll('.featured-card').forEach(card => {
            const projectId = card.dataset.projectId;
            card.addEventListener('click', () => {
                window.open(`https://websim.com/p/${projectId}`, '_blank');
            });
            card.addEventListener('auxclick', (e) => {
                if (e.button === 1) { // Middle click
                    e.preventDefault();
                    window.open(`https://websim.com/p/${projectId}`, '_blank');
                }
            });
        });
        
        return featuredSection;
    }

    static createFeaturedCard(project) {
        const tagsHTML = project.tags.map(tag => 
            `<span class="project-tag tag-${tag}">${tag}</span>`
        ).join('');

        return `
            <div class="featured-card" data-project-id="${project.id}">
                ${project.thumbnail ? `<div class="featured-thumb"><img src="${project.thumbnail}" alt="${project.title}" loading="lazy"></div>` : ''}
                <div class="featured-content">
                    <h3 class="featured-card-title">${project.title}</h3>
                    <p class="featured-card-description">${project.description || '—'}</p>
                    <div class="featured-tags">${tagsHTML}</div>
                    <div class="featured-stats">
                        <span class="featured-stat">♥ ${project.likes || 0}</span>
                        <span class="featured-stat">👁 ${project.views || 0}</span>
                    </div>
                </div>
                <div class="featured-glow"></div>
            </div>
        `;
    }

    static formatDate(dateString) {
        if (!dateString) return 'Unknown';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            year: 'numeric'
        });
    }

    static animateIn(element, delay = 0) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, delay);
    }

    static updateStats(stats) {
        const projectCount = document.getElementById('project-count');
        if (projectCount) projectCount.textContent = this.formatNumber(stats.projects);
    }

    static formatNumber(num) {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    }
}