export class ProjectManager {
    constructor() {
        this.projects = new Map();
        this.featuredProjects = new Set();
        this.initializeProjects();
    }

    initializeProjects() {
        // Future projects will be added here
        // Example structure for when projects are added:
        /*
        this.addProject('project-id-1', {
            tags: ['Game', 'Finished'],
            featured: true,
            customDescription: 'Custom description override',
            internalNotes: 'Internal notes for management'
        });
        */
    }

    addProject(projectId, metadata) {
        this.projects.set(projectId, {
            id: projectId,
            tags: metadata.tags || [],
            featured: metadata.featured || false,
            customDescription: metadata.customDescription || null,
            internalNotes: metadata.internalNotes || '',
            addedDate: new Date().toISOString(),
            ...metadata
        });

        if (metadata.featured) {
            this.featuredProjects.add(projectId);
        }
    }

    removeProject(projectId) {
        this.projects.delete(projectId);
        this.featuredProjects.delete(projectId);
    }

    getProject(projectId) {
        return this.projects.get(projectId);
    }

    getProjectsByTag(tag) {
        return Array.from(this.projects.values()).filter(project => 
            project.tags.includes(tag)
        );
    }

    getFeaturedProjects() {
        return Array.from(this.featuredProjects).map(id => this.projects.get(id));
    }

    mergeWithAPIData(apiProjects) {
        return apiProjects.map(apiProject => {
            const metadata = this.projects.get(apiProject.id) || {};
            return {
                ...apiProject,
                metadata,
                tags: metadata.tags || [],
                featured: metadata.featured || false,
                description: metadata.customDescription || apiProject.description
            };
        });
    }

    filterProjects(projects, tag, viewType = 'all') {
        let filtered = projects;

        if (tag === 'featured') {
            filtered = projects.filter(project => project.featured);
        } else if (tag !== 'all') {
            filtered = projects.filter(project => 
                project.tags.includes(tag)
            );
        }

        return filtered;
    }

    getAvailableTags() {
        const tags = new Set();
        this.projects.forEach(project => {
            project.tags.forEach(tag => tags.add(tag));
        });
        return Array.from(tags);
    }

    updateProjectMetadata(projectId, updates) {
        const existing = this.projects.get(projectId);
        if (existing) {
            this.projects.set(projectId, { ...existing, ...updates });
            
            if (updates.featured) {
                this.featuredProjects.add(projectId);
            } else if (updates.featured === false) {
                this.featuredProjects.delete(projectId);
            }
        }
    }

    exportData() {
        return {
            projects: Object.fromEntries(this.projects),
            featuredProjects: Array.from(this.featuredProjects)
        };
    }

    importData(data) {
        if (data.projects) {
            this.projects = new Map(Object.entries(data.projects));
        }
        if (data.featuredProjects) {
            this.featuredProjects = new Set(data.featuredProjects);
        }
    }
}

