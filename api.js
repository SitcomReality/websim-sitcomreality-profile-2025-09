normalizeProject(item) {
    const src = item.project || item;
    const id = src.id || item.id;
    
    const description = src.description || '';
    const stats = src.stats || {};
    
    const likes = stats.likes || 0;
    const views = stats.views || 0;
    const comments = stats.comments || 0;

    return {
        id,
        title: src.title || '',
        description,
        likes: Number(likes) || 0,
        views: Number(views) || 0,
        comments: Number(comments) || 0,
        created_at: src.created_at || null,
        thumbnail: src.thumbnail || item.project_revision?.current_screenshot_url || 
                  (id ? `https://images.websim.com/v1/site/${id}/600` : null)
    };
}

