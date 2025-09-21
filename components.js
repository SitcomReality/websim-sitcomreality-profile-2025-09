    static createFeaturedCard(project) {
        const tagsHTML = project.tags.map(tag => 
            `<span class="project-tag tag-${tag}">${tag}</span>`
        ).join('');

        const card = document.createElement('div');
        card.className = 'featured-card';
        card.dataset.projectId = project.id;
        
        card.innerHTML = `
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
        `;

        card.addEventListener('click', () => {
            window.open(`https://websim.com/c/${project.id}`, '_blank');
        });

        return card;
    }

    static createFeaturedSection(projects) {
        const featuredSection = document.createElement('div');
        featuredSection.className = 'featured-section';
        
        const featuredProjects = projects.filter(p => p.featured);
        if (featuredProjects.length === 0) return null;

        const featuredGrid = document.createElement('div');
        featuredGrid.className = 'featured-grid';
        
        featuredProjects.forEach(project => {
            const card = this.createFeaturedCard(project);
            featuredGrid.appendChild(card);
        });
        
        featuredSection.appendChild(featuredGrid);
        return featuredSection;
    }

