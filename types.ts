export interface User {
    id: string;
    name: string;
    email: string;
    avatarUrl: string;
    points: number;
    badges: Badge[];
    crew: CrewMember[];
    streak: number;
    unlockedThemes: string[];
    activeTheme: string;
}

export interface CrewMember {
    id: string;
    name: string;
    avatarUrl: string;
}

export interface Badge {
    name: string;
    icon: string;
    date: string;
}

export interface Decision {
    id: string;
    type: 'food' | 'outfit' | 'task' | 'other';
    description: string;
    timestamp: Date;
    energyCost: 1 | 2 | 3;
}

export interface PollOption {
    id: string;
    text: string;
    votes: number;
}

export interface Reaction {
    emoji: string;
    count: number;
    reacted: boolean;
}

export interface Poll {
    id: string;
    question: string;
    options: PollOption[];
    createdBy: string;
    voted?: boolean;
    recipientId?: 'all' | string;
    reactions?: Reaction[];
}

export type View = 'dashboard' | 'crew' | 'chat' | 'profile';

export interface Theme {
    id: string;
    name: string;
    cost: number;
    className: string;
    primaryColor: string;
}

export interface ChatMessage {
    id: string;
    text: string;
    sender: {
        id: string;
        name: string;
        avatarUrl: string;
    };
    timestamp: Date;
}
