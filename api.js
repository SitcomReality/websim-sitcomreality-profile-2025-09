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
            
            this.cache.set(cacheKey, {
                data: data.projects?.data || [],
                timestamp: Date.now()
            });
            
            return data.projects?.data || [];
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
            const [followersResponse, projectsResponse] = await Promise.all([
                fetch(`/api/v1/users/${username}/followers`),
                fetch(`/api/v1/users/${username}/projects`)
            ]);
            
            const followersData = await followersResponse.json();
            const projectsData = await projectsResponse.json();
            
            const stats = {
                followers: followersData.followers?.total || 0,
                projects: projectsData.projects?.total || 0,
                totalLikes: projectsData.projects?.data?.reduce((sum, project) => sum + (project.likes || 0), 0) || 0
            };
            
            this.cache.set(cacheKey, {
                data: stats,
                timestamp: Date.now()
            });
            
            return stats;
        } catch (error) {
            console.error('Error fetching user stats:', error);
            return { followers: 0, projects: 0, totalLikes: 0 };
        }
    }

    clearCache() {
        this.cache.clear();
    }
}

