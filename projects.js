    addProject(projectId, metadata) {
        this.projects.set(projectId, {
            id: projectId,
            tags: metadata.tags || [],
            featured: metadata.featured || false,
            customDescription: metadata.customDescription || null,
            customThumbnail: metadata.customThumbnail || null,
            internalNotes: metadata.internalNotes || '',
            addedDate: new Date().toISOString(),
            ...metadata
        });

        if (metadata.featured) {
            this.featuredProjects.add(projectId);
        }
    }

