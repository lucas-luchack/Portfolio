export enum Category {
    WEBSITE = 'website',
}

export const Technologies = {
    REACT: 'React',
    VUE: 'Vue',
    ANGULAR: 'Angular',
    SVELTE: 'Svelte',
    NUXT: 'Nuxt',
    NEXT: 'Next.js',
    NODE: 'Node.js',
    EXPRESS: 'Express.js',
    DJANGO: 'Django',
    FLASK: 'Flask',
    LARAVEL: 'Laravel',
    SPRING: 'Spring Boot',
    RUBY_ON_RAILS: 'Ruby on Rails',
    WORDPRESS: 'WordPress',
    HTML_CSS_JS: 'HTML/CSS/JS',
    TYPESCRIPT: 'TypeScript',
    PYTHON: 'Python',
    PHP: 'PHP',
    JAVA: 'Java',
    TAILWIND: 'Tailwind CSS',
}
export type Technology = keyof typeof Technologies;

export type Icon = DistantIcon | SvgIcon | ClassIcon;

export const isDistantIcon = (icon: Icon): icon is DistantIcon => icon.type === 'url';
export const isSvgIcon = (icon: Icon): icon is SvgIcon => icon.type === 'svg';
export const isClassIcon = (icon: Icon): icon is ClassIcon => icon.type === 'class';

interface BaseIcon {
    name: string;
    type: 'url' | 'svg' | 'class';
}

export interface DistantIcon extends BaseIcon {
    type: 'url';
    url: string;
}

export interface SvgIcon extends BaseIcon {
    type: 'svg';
    svg: string;
}

export interface ClassIcon extends BaseIcon {
    type: 'class';
    className: string;
}