normalizeProject(item) {
        const src = item.project || item.site || item.project_revision || item;
        const id = src.id || item.project?.id || item.site?.id || item.project_revision?.id;
        
        let description = item.project?.description || src.description || src.meta?.description || item.description || src.prompt || '';
        if (typeof description === 'object' && description !== null) {
            description = description.text || description.rendered || description.content || JSON.stringify(description);
        }

        const extractNumber = v => {
            if (v == null) return 0;
            if (typeof v === 'object') return Number(v.total ?? v.count ?? v.value ?? 0) || 0;
            return Number(v) || 0;
        };

        const stats = item.project?.stats || item.stats || src.stats || {};
        
        const likes = extractNumber(stats.likes);
        const views = extractNumber(stats.views);
        const comments = extractNumber(stats.comments);

        return {
            id,
            title: item.project?.title || src.title || src.name || '',
            description: description || '',
            likes: Number(likes) || 0,
            views: Number(views) || 0,
            comments: Number(comments) || 0,
            created_at: item.project?.created_at || src.created_at || src.createdAt || src.created || null,
            thumbnail: item.project_revision?.current_screenshot_url || (id ? `https://images.websim.com/v1/site/${id}/600` : null)
        };
    }

