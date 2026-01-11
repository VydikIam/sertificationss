import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');

export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    category: string;
    date: string;
    imageUrl: string;
}

export interface Application {
    id: string;
    customerName: string;
    contactPerson: string;
    email: string;
    phone: string;
    serviceType: string;
    message: string;
    status: 'new' | 'in_progress' | 'completed';
    date: string;
}

export const db = {
    posts: {
        getAll: async (): Promise<BlogPost[]> => {
            const data = await fs.readFile(path.join(DATA_DIR, 'posts.json'), 'utf-8');
            return JSON.parse(data);
        },
        getById: async (id: string): Promise<BlogPost | undefined> => {
            const posts = await db.posts.getAll();
            return posts.find((p) => p.id === id);
        },
        getBySlug: async (slug: string): Promise<BlogPost | undefined> => {
            const posts = await db.posts.getAll();
            return posts.find((p) => p.slug === slug);
        },
        create: async (post: BlogPost): Promise<void> => {
            const posts = await db.posts.getAll();
            posts.push(post);
            await fs.writeFile(path.join(DATA_DIR, 'posts.json'), JSON.stringify(posts, null, 2));
        },
        update: async (updatedPost: BlogPost): Promise<void> => {
            const posts = await db.posts.getAll();
            const index = posts.findIndex((p) => p.id === updatedPost.id);
            if (index !== -1) {
                posts[index] = updatedPost;
                await fs.writeFile(path.join(DATA_DIR, 'posts.json'), JSON.stringify(posts, null, 2));
            }
        },
        delete: async (id: string): Promise<void> => {
            let posts = await db.posts.getAll();
            posts = posts.filter((p) => p.id !== id);
            await fs.writeFile(path.join(DATA_DIR, 'posts.json'), JSON.stringify(posts, null, 2));
        }
    },
    settings: {
        getAll: async () => {
            const data = await fs.readFile(path.join(DATA_DIR, 'settings.json'), 'utf-8');
            return JSON.parse(data);
        },
        update: async (newSettings: any) => {
            await fs.writeFile(path.join(DATA_DIR, 'settings.json'), JSON.stringify(newSettings, null, 2));
        }
    },
    applications: {
        getAll: async (): Promise<Application[]> => {
            try {
                const data = await fs.readFile(path.join(DATA_DIR, 'applications.json'), 'utf-8');
                return JSON.parse(data);
            } catch (e) {
                return [];
            }
        },
        create: async (app: Application): Promise<void> => {
            const apps = await db.applications.getAll();
            apps.push(app);
            await fs.writeFile(path.join(DATA_DIR, 'applications.json'), JSON.stringify(apps, null, 2));
        },
        updateStatus: async (id: string, status: Application['status']): Promise<void> => {
            const apps = await db.applications.getAll();
            const app = apps.find((a) => a.id === id);
            if (app) {
                app.status = status;
                await fs.writeFile(path.join(DATA_DIR, 'applications.json'), JSON.stringify(apps, null, 2));
            }
        }
    }
};
