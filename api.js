export class WebsimAPI {
    constructor() {
        this.cache = new Map();
        this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
    }

    async getUser() {
        try {
            return await window.websim.getCreator();
        } catch (error) {
            console.error('Error fetching user:', error);
            return null;
        }
    }

    async getUserProjects(username, limit = 50) {
        const cacheKey = `user-projects-${username}`;
        
        if (this.cache.has(cacheKey)) {
            const cached = this.cache.get(cacheKey);
            if (Date.now() - cached.timestamp < this.cacheTimeout) {
                return cached.data;
            }
        }

        try {
            const response = await fetch(`/api/v1/users/${username}/projects?limit=${limit}`);
            const data = await response.json();
            const raw = data.projects?.data || data.data || data.projects || [];
            
            // Log the first project to inspect the structure
            if (raw.length > 0) {
                console.log('First project object:', JSON.stringify(raw[0], null, 2));
            }
            
            const normalized = raw.map(p => this.normalizeProject(p)).filter(p => p.id);
            this.cache.set(cacheKey, { data: normalized, timestamp: Date.now() });
            return normalized;
        } catch (error) {
            console.error('Error fetching user projects:', error);
            return [];
        }
    }

    async getUserStats(username) {
        const cacheKey = `user-stats-${username}`;
        
        if (this.cache.has(cacheKey)) {
            const cached = this.cache.get(cacheKey);
            if (Date.now() - cached.timestamp < this.cacheTimeout) {
                return cached.data;
            }
        }

        try {
            const [followersResponse, userProjects] = await Promise.all([
                fetch(`/api/v1/users/${username}/followers`),
                this.getUserProjects(username)
            ]);
            const followersData = await followersResponse.json();
            const stats = {
                followers: followersData.followers?.total || followersData.total || 0,
                projects: userProjects.length,
                totalLikes: userProjects.reduce((s, p) => s + (p.likes || 0), 0)
            };
            this.cache.set(cacheKey, { data: stats, timestamp: Date.now() });
            return stats;
        } catch (error) {
            console.error('Error fetching user stats:', error);
            return { followers: 0, projects: 0, totalLikes: 0 };
        }
    }

    clearCache() {
        this.cache.clear();
    }

    normalizeProject(item) {
        const src = item.project || item;
        const id = src.id || item.id;
        
        const description = src.description || '';
        const stats = src.stats || {};
        
        const likes = stats.likes || 0;
        const views = stats.views || 0;
        const comments = stats.comments || 0;

        let thumbnail = null;
        
        // Check for thumbnail in project object
        if (src.thumbnail) {
            if (typeof src.thumbnail === 'string') {
                thumbnail = src.thumbnail;
            } else if (src.thumbnail.url) {
                thumbnail = src.thumbnail.url;
            }
        }
        
        // Fallback to screenshot if no thumbnail
        if (!thumbnail && item.project_revision?.current_screenshot_url) {
            thumbnail = item.project_revision.current_screenshot_url;
        }
        
        // Final fallback to generated thumbnail
        if (!thumbnail && id) {
            thumbnail = `https://images.websim.com/v1/site/${id}/600`;
        }

        return {
            id,
            title: src.title || '',
            description,
            likes: Number(likes) || 0,
            views: Number(views) || 0,
            comments: Number(comments) || 0,
            created_at: src.created_at || null,
            thumbnail
        };
    }
}