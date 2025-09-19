import React, { useMemo } from 'react';
import type { Poll, PollOption, Reaction } from '../types';
import { defaultReactions } from '../data';

interface CrewPageProps {
    polls: Poll[];
    onVote: (pollId: string, optionId: string) => void;
    onReact: (pollId: string, emoji: string) => void;
    onOpenCreatePollModal: () => void;
    userId: string;
}

const CrewPage: React.FC<CrewPageProps> = ({ polls, onVote, onReact, onOpenCreatePollModal, userId }) => {
    
    const visiblePolls = useMemo(() => {
        return polls.filter(p => p.recipientId === 'all' || p.recipientId === userId);
    }, [polls, userId]);
    
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                 <h1 className="text-4xl text-gray-800">Ask Your Besties! 💖</h1>
                 <button onClick={onOpenCreatePollModal} className="bg-[var(--c-primary)] text-white py-2 px-4 rounded-full text-sm hover:bg-[var(--c-primary-hover)] transition-all shadow-lg transform hover:scale-105">
                    ✨ New Poll
                </button>
            </div>
            <div className="space-y-4">
                {visiblePolls.map(poll => (
                    <PollCard key={poll.id} poll={poll} onVote={onVote} onReact={onReact} />
                ))}
            </div>
             <div className="mt-8 text-center bg-white p-6 rounded-2xl shadow-md">
                <p>Invite Your Fave People! 🎉</p>
                <p className="text-2xl font-mono tracking-widest bg-[var(--c-primary-light)] text-[var(--c-primary-dark)] p-2 rounded-lg my-2 border-2 border-dashed border-[var(--c-border)]">BUDDY-A4B2</p>
                <p className="text-xs text-gray-500">Share this secret code to grow your amazing crew! 🤫</p>
            </div>
        </div>
    );
};

const PollCard: React.FC<{ poll: Poll; onVote: (pollId: string, optionId: string) => void; onReact: (pollId: string, emoji: string) => void; }> = ({ poll, onVote, onReact }) => {
    const totalVotes = poll.options.reduce((sum, option) => sum + option.votes, 0);
    const isDM = poll.recipientId !== 'all';

    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-4">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-xs text-gray-500">From your bestie {poll.createdBy}</p>
                        <h3 className="text-lg mt-1">{poll.question}</h3>
                    </div>
                    {isDM && <span className="text-xs bg-yellow-100 text-yellow-800 font-bold px-2 py-1 rounded-full">SECRET</span>}
                </div>
            </div>
            <div className="px-4 pb-4 space-y-2">
                {poll.options.map(option => (
                    <PollOptionComponent
                        key={option.id}
                        option={option}
                        totalVotes={totalVotes}
                        hasVoted={!!poll.voted}
                        onVote={() => onVote(poll.id, option.id)}
                    />
                ))}
            </div>
            <div className="px-4 pb-4 flex justify-between items-center">
                <div className="flex space-x-2">
                    {(poll.reactions ?? defaultReactions).map(reaction => (
                        <ReactionButton key={reaction.emoji} reaction={reaction} onReact={() => onReact(poll.id, reaction.emoji)} />
                    ))}
                </div>
                 {poll.voted && <div className="text-xs text-[var(--c-primary-dark)]">+5 Sparkles! ✨</div>}
            </div>
        </div>
    );
};

const ReactionButton: React.FC<{ reaction: Reaction; onReact: () => void }> = ({ reaction, onReact }) => (
    <button 
        onClick={onReact}
        className={`px-2 py-1 rounded-full flex items-center text-xs transition-colors duration-200 ${reaction.reacted ? 'bg-[var(--c-primary-light)] text-[var(--c-primary-dark)]' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'}`}>
        <span>{reaction.emoji}</span>
        <span className="ml-1 font-bold">{reaction.count}</span>
    </button>
);


const PollOptionComponent: React.FC<{ 
    option: PollOption, 
    totalVotes: number, 
    hasVoted: boolean, 
    onVote: () => void 
}> = ({ option, totalVotes, hasVoted, onVote }) => {
    const percentage = totalVotes > 0 ? Math.round((option.votes / totalVotes) * 100) : 0;

    if (hasVoted) {
        return (
            <div className="relative w-full bg-gray-200 rounded-full h-10 flex items-center text-sm">
                <div 
                    className="absolute top-0 left-0 h-full bg-[var(--c-accent)] rounded-full"
                    style={{ width: `${percentage}%`, transition: 'width 0.5s ease-in-out', backgroundColor: 'var(--c-primary-light)' }}
                />
                <div className="relative z-10 w-full flex justify-between items-center px-3">
                    <span className="text-gray-700">{option.text}</span>
                    <span className="text-[var(--c-primary-dark)] font-bold">{percentage}%</span>
                </div>
            </div>
        );
    }

    return (
        <button 
            onClick={onVote}
            className="w-full text-left bg-gray-100 hover:bg-[var(--c-primary-light)] border border-gray-200 hover:border-[var(--c-border)] p-3 rounded-xl transition-colors text-gray-700">
            {option.text}
        </button>
    );
};


export default CrewPage;