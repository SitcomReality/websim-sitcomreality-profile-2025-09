export class ProjectManager {
    constructor() {
        this.projects = new Map();
        this.featuredProjects = new Set();
        this.initializeProjects();
    }

    initializeProjects() {
        // Add project metadata with tags and featured status
        this.addProject('i1uj07jmtpm6j1vdjed1', {
            tags: ['Featured', 'Game', 'Visual', 'WIP'],
            featured: true
        });
        
        this.addProject('hufayh14hncvho6h7s5n', {
            tags: ['Visual', 'WIP']
        });
        
        this.addProject('qmowqw8hiuovvdwd5o4i', {
            tags: ['Featured', 'Tool'],
            featured: true
        });
        
        // Newly added featured project
        this.addProject('ow70l9fbzi9iv1vf5s0q', {
            tags: ['Game', 'Visual'],
            featured: true
        });
        
        // Newly added project (now featured)
        this.addProject('55tezmbc1toiwv9jbce_', {
            tags: ['Featured', 'Game', 'Visual'],
            featured: true
        });
        
        this.addProject('4anc6z111e5266_4oe0q', {
            tags: ['Game', 'WIP']
        });
        
        this.addProject('gsvr_qti4b9uw3_f3h2e', {
            tags: ['Game', 'WIP']
        });
        
        this.addProject('70ioreqa5c0lp_rpw2rl', {
            tags: ['Game']
        });
        
        this.addProject('xczvaq16bkhc44qh2dvi', {
            tags: ['Tool', 'Game']
        });
        
        this.addProject('lpj2hau381mg9zxulvqk', {
            tags: ['Tool', 'Visual']
        });
        
        this.addProject('g__s7av40x38v_ea2o3x', {
            tags: ['Tool', 'Game']
        });
        
        this.addProject('i4uvm6nfmc4_jb_7vsrh', {
            tags: ['Game']
        });
        
        this.addProject('2zsb0vtyjs1exni5pme1', {
            tags: ['Tool', 'Visual']
        });
        
        this.addProject('7tfxa1pyuojl30iriy04', {
            tags: ['Game']
        });
        
        this.addProject('ahsnyclos__omrd8gvva', {
            tags: ['Tool', 'Visual']
        });
        
        this.addProject('xf11ipsng8w2ed7nnqbw', {
            tags: ['Tool', 'Audio']
        });
        
        this.addProject('x0qficmtdyjvglpf_4z_', {
            tags: ['Game', 'Abandoned']
        });
        
        this.addProject('dscvamgejc_0hsupaiy5', {
            tags: ['Tool', 'Game']
        });
        
        this.addProject('yyywnd7b2m27v3ey5qto', {
            tags: ['Tool', 'Visual']
        });
        
        this.addProject('zuwba_cnujr48kq39s42', {
            tags: ['Game', 'Visual']
        });
        
        this.addProject('bk3u8yfuf22fgk35i0at', {
            tags: ['Info']
        });
        
        this.addProject('85nvun7l4p7o80v7jtdd', {
            tags: ['Tool']
        });
        
        this.addProject('w5qb0j66h66e8bw6vtwv', {
            tags: ['Game']
        });
        
        this.addProject('dyhxj6_67a8kb5qrq7pq', {
            tags: ['Game']
        });

        // New projects added
        this.addProject('_z3ks_okrtkxa10t52y0', {
            tags: ['Tool', 'Experiment', 'Visual']
        });
        
        this.addProject('ndhrek86riitiq4ba7zq', {
            tags: ['Tool', 'Visual']
        });
        
        this.addProject('omszny2kivglbeb71cka', {
            tags: ['Audio', 'Experiment']
        });
        
        this.addProject('x20ytlayrazkkyehz9ob', {
            tags: ['Experiment']
        });
        
        this.addProject('qpcl_w4vwhmowsgb784p', {
            tags: ['Experiment']
        });
        
        this.addProject('vacp80nvd2hfar_9skv5', {
            tags: ['Game', 'WIP']
        });
        
        this.addProject('07mmlbrjtmcmcoddhrpn', {
            tags: ['Experiment'],
            customDescription: 'Blob Forge'
        });

        // New project added
        this.addProject('tchzmun3py53ocig7sz_', {
            tags: ['Game', 'WIP']
        });

        // New projects added
        this.addProject('1xn7f8ygnksvhsy45eha', {
            tags: ['Experiment']
        });

        this.addProject('fuklde64wo9y_f86nbaj', {
            tags: ['Game', 'WIP']
        });

        // New project added
        this.addProject('i359cniwg5zk_uo6t5t3', {
            tags: ['Tool']
        });

        // Newly requested additions
        this.addProject('r_17f8c5vrjjk7m4kbik', {
            tags: ['Game', 'WIP']
        });

        this.addProject('2uaxsexic62rvvns952u', {
            tags: ['Game', 'Visual', 'WIP']
        });

        // Added per latest request:
        this.addProject('wz2jmwyygb8pt_nmewl8', {
            tags: ['Game', 'Tool', 'WIP']
        });

        this.addProject('i3sn5akhcki_eg3lviyf', {
            tags: ['Game', 'WIP']
        });

        // New additions requested now:
        this.addProject('t318glwcf0s88eoez7qz', {
            tags: ['Game', 'Tool']
        });

        this.addProject('o_xu5ptsqaor_hzewe8_', {
            tags: ['Game', 'WIP', 'Experiment']
        });

        this.addProject('3b8q45df8hiq7hhsbdd4', {
            tags: ['Game', 'WIP']
        });

        // Hidden projects - these will be filtered out
        this.addProject('mt70rrciyjbt0wj_bser', {
            tags: ['Hidden']
        });
        
        this.addProject('l_d6_d7vmht62zs96ykd', {
            tags: ['Hidden']
        });

        // Newly requested additions:
        // r66bfg21ke07mnk5f_qb as Tool + Visual (now featured)
        this.addProject('r66bfg21ke07mnk5f_qb', {
            tags: ['Featured', 'Tool', 'Visual'],
            featured: true
        });

        // 5a99zzzr_en2z0umhatn as Game + WIP + Experiment
        this.addProject('5a99zzzr_en2z0umhatn', {
            tags: ['Game', 'WIP', 'Experiment']
        });

        // skxt3adf89291mrd4vsw as Game + WIP
        this.addProject('skxt3adf89291mrd4vsw', {
            tags: ['Game', 'WIP']
        });

        // 1u935fc9s9bgo6aqbqrt as Game + WIP + Experiment + Visual (now featured)
        this.addProject('1u935fc9s9bgo6aqbqrt', {
            tags: ['Featured', 'Game', 'WIP', 'Experiment', 'Visual'],
            featured: true
        });

        // Hide the two specified projects by marking them Hidden
        this.addProject('1m6uxbkonzkhgu0_nao4', {
            tags: ['Hidden']
        });

        this.addProject('g9uk8x6b8ejjfpqzcz05', {
            tags: ['Hidden']
        });

        // Added per latest request: three new Game + WIP projects
        this.addProject('kymw7t8zuhke38h7eplr', {
            tags: ['Game', 'WIP']
        });

        this.addProject('6q9a_iygqigrb_t07v1c', {
            tags: ['Game', 'WIP']
        });

        this.addProject('v423t1uiej4kh0_menlo', {
            tags: ['Game', 'WIP']
        });

        // Newly requested: add additional Game + WIP projects
        this.addProject('a88q3zamcvl1jwyfe841', {
            tags: ['Game', 'WIP']
        });

        this.addProject('pbvof7l28eak4htsmi51', {
            tags: ['Game', 'WIP']
        });

        this.addProject('qht4t7adma5ydqh9_dst', {
            tags: ['Game', 'WIP']
        });

        // Add requested project (game + WIP)
        this.addProject('kymw7t8zuhke38h7eplr', {
            tags: ['Game', 'WIP']
        });

        // Add requested experiment projects
        this.addProject('3i9q6jo60jfk40h1h5u8', {
            tags: ['Experiment']
        });

        this.addProject('1mfe62kmyjm1yh923q5a', {
            tags: ['Experiment']
        });

        // Newly requested: add project 3vf3hj9v_vuxp03b622p with Game + WIP
        this.addProject('3vf3hj9v_vuxp03b622p', {
            tags: ['Game', 'WIP']
        });

        // Added: mark 4vdz4o66161dvxm779it as featured
        this.addProject('4vdz4o66161dvxm779it', {
            tags: ['Featured', 'Game', 'Visual'],
            featured: true
        });

        // Added new project as Game + Visual + WIP + Featured
        this.addProject('2nqlg6lj0rpumh_7hymf', {
            tags: ['Featured', 'Game', 'Visual', 'WIP'],
            featured: true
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

        // Filter out hidden projects first
        filtered = projects.filter(project => 
            !project.tags.includes('Hidden') && 
            !project.metadata?.tags?.includes('Hidden')
        );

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