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

    async getUserProjects(username, limit = 50, offset = 0) {
        const cacheKey = `user-projects-${username}-${offset}-${limit}`;

        if (this.cache.has(cacheKey)) {
            const cached = this.cache.get(cacheKey);
            if (Date.now() - cached.timestamp < this.cacheTimeout) {
                return cached.data;
            }
        }

        try {
            // Fetch both posted and non-posted projects
            const [publicResponse, postedResponse] = await Promise.all([
                fetch(`/api/v1/users/${username}/projects?limit=${limit}&offset=${offset}`),
                fetch(`/api/v1/users/${username}/projects?limit=${limit}&offset=${offset}&posted=true`)
            ]);

            const publicData = await publicResponse.json();
            const postedData = await postedResponse.json();

            // Combine and deduplicate projects
            const publicProjects = publicData.projects?.data || publicData.data || publicData.projects || [];
            const postedProjects = postedData.projects?.data || postedData.data || postedData.projects || [];

            // Create a Map to deduplicate by project ID
            const allProjects = new Map();

            // Add public projects first
            publicProjects.forEach(project => {
                const normalized = this.normalizeProject(project);
                if (normalized.id) {
                    allProjects.set(normalized.id, normalized);
                }
            });

            // Add posted projects (will overwrite duplicates if any)
            postedProjects.forEach(project => {
                const normalized = this.normalizeProject(project);
                if (normalized.id) {
                    allProjects.set(normalized.id, normalized);
                }
            });

            const normalized = Array.from(allProjects.values());
            const hasMore = normalized.length === limit;

            this.cache.set(cacheKey, { data: { projects: normalized, hasMore }, timestamp: Date.now() });
            return { projects: normalized, hasMore };
        } catch (error) {
            console.error('Error fetching user projects:', error);
            return { projects: [], hasMore: false };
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
                projects: userProjects.projects.length,
                totalLikes: userProjects.projects.reduce((s, p) => s + (p.likes || 0), 0)
            };
            this.cache.set(cacheKey, { data: stats, timestamp: Date.now() });
            return stats;
        } catch (error) {
            console.error('Error fetching user stats:', error);
            return { followers: 0, projects: 0, totalLikes: 0 };
        }
    }

    async getProjectById(projectId) {
        const cacheKey = `project-${projectId}`;

        if (this.cache.has(cacheKey)) {
            const cached = this.cache.get(cacheKey);
            if (Date.now() - cached.timestamp < this.cacheTimeout) {
                return cached.data;
            }
        }

        try {
            const response = await fetch(`/api/v1/projects/${projectId}`);
            const data = await response.json();
            
            const project = this.normalizeProject(data);
            this.cache.set(cacheKey, { data: project, timestamp: Date.now() });
            return project;
        } catch (error) {
            console.error(`Error fetching project ${projectId}:`, error);
            return null;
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