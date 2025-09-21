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

        const thumbnailHTML = project.thumbnail ? 
            `<div class="project-thumb"><img src="${project.thumbnail}" alt="${project.title}" loading="lazy" style="width:100%;height:100%;object-fit:cover;"></div>` : '';

        card.innerHTML = `
            ${thumbnailHTML}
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
            window.open(`https://websim.com/c/${project.id}`, '_blank');
        });

        return card;
    }

