export class ProjectManager {
    constructor() {
        this.projects = new Map();
        this.featuredProjects = new Set();
        this.placeholderPrefix = 'TEMP_PLACEHOLDER_';
        
        /* @tweakable array of 10 placeholder project configurations with tags and descriptions */
        this.placeholderConfigs = [
            { tags: ['Game', 'WIP'], featured: false, customDescription: 'A gaming experiment in progress' },
            { tags: ['Tool', 'Audio'], featured: false, customDescription: 'Audio manipulation tool' },
            { tags: ['Visual', 'Experiment'], featured: false, customDescription: 'Visual effects playground' },
            { tags: ['Info', 'Finished'], featured: false, customDescription: 'Information visualization' },
            { tags: ['Experiment', 'WIP'], featured: false, customDescription: 'Experimental interface' },
            { tags: ['Game', 'Featured'], featured: true, customDescription: 'Featured interactive experience' },
            { tags: ['Tool', 'Visual'], featured: false, customDescription: 'Visual editing utility' },
            { tags: ['Audio', 'Experiment'], featured: false, customDescription: 'Sound exploration tool' },
            { tags: ['Info', 'Tool'], featured: false, customDescription: 'Data processing utility' },
            { tags: ['Game', 'Audio'], featured: false, customDescription: 'Audio-driven game' }
        ];
        
        /* @tweakable array of 10 placeholder project IDs - change any 'TEMP_PLACEHOLDER_x' to a real project ID to make it active */
        this.placeholderIds = [
            'TEMP_PLACEHOLDER_0',
            'TEMP_PLACEHOLDER_1',
            'TEMP_PLACEHOLDER_2',
            'TEMP_PLACEHOLDER_3',
            'TEMP_PLACEHOLDER_4',
            'TEMP_PLACEHOLDER_5',
            'TEMP_PLACEHOLDER_6',
            'TEMP_PLACEHOLDER_7',
            'TEMP_PLACEHOLDER_8',
            'TEMP_PLACEHOLDER_9'
        ];
        
        this.initializeProjects();
    }

    initializeProjects() {
        // Add 10 temporary placeholder projects
        this.placeholderConfigs.forEach((config, index) => {
            /* @tweakable individual placeholder project ID - change this to a real project ID */
            const projectId = this.placeholderIds[index] || `${this.placeholderPrefix}${index}`;
            this.addProject(projectId, {
                tags: config.tags,
                featured: config.featured,
                customDescription: config.customDescription,
                internalNotes: 'Temporary placeholder - requires real project ID'
            });
        });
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
            project.tags.includes(tag) && !this.isPlaceholderProject(project.id)
        );
    }

    getFeaturedProjects() {
        return Array.from(this.featuredProjects)
            .map(id => this.projects.get(id))
            .filter(project => !this.isPlaceholderProject(project.id));
    }

    mergeWithAPIData(apiProjects) {
        // Filter out placeholder projects from API data merge
        const metadataProjects = Array.from(this.projects.entries())
            .filter(([id]) => !this.isPlaceholderProject(id))
            .map(([id, metadata]) => ({ id, ...metadata }));
        
        const merged = apiProjects.map(apiProject => {
            const metadata = this.projects.get(apiProject.id) || {};
            return {
                ...apiProject,
                metadata,
                tags: metadata.tags || [],
                featured: metadata.featured || false,
                description: metadata.customDescription || apiProject.description
            };
        });

        return [...merged, ...metadataProjects];
    }

    filterProjects(projects, tag, viewType = 'all') {
        // Filter out placeholder projects
        let filtered = projects.filter(project => !this.isPlaceholderProject(project.id));

        if (tag === 'featured') {
            filtered = filtered.filter(project => project.featured);
        } else if (tag !== 'all') {
            filtered = filtered.filter(project => 
                project.tags.includes(tag)
            );
        }

        return filtered;
    }

    getAvailableTags() {
        const tags = new Set();
        this.projects.forEach(project => {
            if (!this.isPlaceholderProject(project.id)) {
                project.tags.forEach(tag => tags.add(tag));
            }
        });
        return Array.from(tags);
    }

    isPlaceholderProject(projectId) {
        return typeof projectId === 'string' && projectId.startsWith(this.placeholderPrefix);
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