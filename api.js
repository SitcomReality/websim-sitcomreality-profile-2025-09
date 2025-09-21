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
        const src = item.site || item.project || item;
        return {
            id: src.id || src.site_id || src.project_id,
            title: src.title || src.name || '',
            description: src.description || src.desc || '',
            likes: src.likes ?? src.like_count ?? src.hearts ?? 0,
            views: src.views ?? src.view_count ?? src.impressions ?? 0,
            created_at: src.created_at || src.createdAt || src.created || null
        };
    }
}