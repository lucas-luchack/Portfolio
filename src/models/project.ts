import type { Category, Technology } from './constants.ts';
import type { Link } from './link.ts';

export interface Project {
    slug: string;
    name: string;
    description: string;
    icon?: string;
    lastEdited: Date;
    createdAt: Date;
    categories: Category[];
    technologies: Technology[];
    ownProject: boolean;
    links: Link[];
    github?: {
        repo: string;
        stars?: number;
        forks?: number;
    };
}