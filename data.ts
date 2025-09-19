import type { User, Decision, Poll, Theme, ChatMessage, Reaction } from './types';

export const mockUser: User = {
    id: 'u1',
    name: 'Alex',
    email: 'alex@example.com',
    avatarUrl: 'https://i.pravatar.cc/150?u=u1',
    points: 125,
    badges: [
        { name: 'First Poll', icon: '🗳️', date: 'Jun 1' },
        { name: 'Super Voter', icon: '⚡', date: 'Jun 5' },
        { name: 'Decision Maker', icon: '🎯', date: 'Jun 10' },
    ],
    crew: [
        { id: 'u2', name: 'Ben', avatarUrl: 'https://i.pravatar.cc/150?u=u2' },
        { id: 'u3', name: 'Chloe', avatarUrl: 'https://i.pravatar.cc/150?u=u3' },
        { id: 'u4', name: 'David', avatarUrl: 'https://i.pravatar.cc/150?u=u4' },
    ],
    streak: 3,
    unlockedThemes: ['default-pink'],
    activeTheme: 'default-pink',
};

export const mockDecisions: Decision[] = [
    { id: 'd1', type: 'food', description: 'Oatmeal for breakfast', timestamp: new Date('2023-10-27T08:00:00'), energyCost: 1 },
    { id: 'd2', type: 'outfit', description: 'Blue shirt and jeans', timestamp: new Date('2023-10-27T08:30:00'), energyCost: 2 },
    { id: 'd3', type: 'task', description: 'Answer high-priority emails', timestamp: new Date('2023-10-27T09:15:00'), energyCost: 3 },
    { id: 'd4', type: 'food', description: 'Salad for lunch', timestamp: new Date('2023-10-27T12:30:00'), energyCost: 1 },
    { id: 'd5', type: 'task', description: 'Team meeting slides', timestamp: new Date('2023-10-27T14:00:00'), energyCost: 3 },
    { id: 'd6', type: 'other', description: 'Book dentist appointment', timestamp: new Date('2023-10-26T17:00:00'), energyCost: 2 },
    { id: 'd7', type: 'food', description: 'Pizza for dinner', timestamp: new Date('2023-10-26T19:00:00'), energyCost: 1 },
];

export const mockPolls: Poll[] = [
    {
        id: 'p1',
        question: 'Which movie should I watch tonight?',
        createdBy: 'Chloe',
        recipientId: 'all',
        options: [
            { id: 'p1o1', text: 'Action Movie', votes: 5 },
            { id: 'p1o2', text: 'Comedy Special', votes: 8 },
        ],
        reactions: [
            { emoji: '😂', count: 2, reacted: false },
            { emoji: '😍', count: 4, reacted: true },
            { emoji: '🤔', count: 1, reacted: false },
        ]
    },
    {
        id: 'p2',
        question: 'Help me pick a new profile picture!',
        createdBy: 'Ben',
        recipientId: 'all',
        options: [
            { id: 'p2o1', text: 'Option A (serious)', votes: 2 },
            { id: 'p2o2', text: 'Option B (silly)', votes: 11 },
        ],
        voted: true,
    },
    {
        id: 'p3',
        question: 'What color should I paint my office?',
        createdBy: 'David',
        recipientId: 'all',
        options: [
            { id: 'p3o1', text: 'Calm Blue', votes: 7 },
            { id: 'p3o2', text: 'Energetic Green', votes: 4 },
            { id: 'p3o3', text: 'Minimalist Gray', votes: 6 },
        ],
    },
    {
        id: 'p4',
        question: 'Secret question! Which shoes for my date?',
        createdBy: 'Chloe',
        recipientId: 'u1', // This is a direct poll to Alex
        options: [
            { id: 'p4o1', text: 'Sparkly heels', votes: 0 },
            { id: 'p4o2', text: 'Cute flats', votes: 0 },
        ],
    },
];

export const availableThemes: Theme[] = [
    { id: 'default-pink', name: 'Cotton Candy', cost: 0, className: '', primaryColor: '#ec4899' },
    { id: 'theme-lavender', name: 'Lavender Dream', cost: 100, className: 'theme-lavender', primaryColor: '#8b5cf6' },
    { id: 'theme-mint', name: 'Minty Fresh', cost: 100, className: 'theme-mint', primaryColor: '#22c55e' },
];

export const mockMessages: ChatMessage[] = [
    {
        id: 'm1',
        text: 'OMG that poll about the profile pic was hilarious! B was the only choice 😂',
        sender: { id: 'u3', name: 'Chloe', avatarUrl: 'https://i.pravatar.cc/150?u=u3' },
        timestamp: new Date(Date.now() - 1000 * 60 * 5),
    },
    {
        id: 'm2',
        text: 'I know right?! Thanks for voting everyone!',
        sender: { id: 'u2', name: 'Ben', avatarUrl: 'https://i.pravatar.cc/150?u=u2' },
        timestamp: new Date(Date.now() - 1000 * 60 * 3),
    },
    {
        id: 'm3',
        text: 'Anytime! What are we all doing this weekend?',
        sender: { id: 'u1', name: 'Alex', avatarUrl: 'https://i.pravatar.cc/150?u=u1' },
        timestamp: new Date(Date.now() - 1000 * 60 * 1),
    }
];

export const defaultReactions: Reaction[] = [
    { emoji: '😂', count: 0, reacted: false },
    { emoji: '😍', count: 0, reacted: false },
    { emoji: '🤔', count: 0, reacted: false },
];