export type PillType = 'tech' | 'other';

export interface Pill {
    type: PillType;
    label: string;
    icon?: string;
    color?: string;
    url?: string;
}