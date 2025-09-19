import React, { useState, useCallback, useEffect } from 'react';
import { mockUser, mockDecisions, mockPolls, availableThemes, mockMessages, defaultReactions } from './data';
import type { User, Decision, Poll, View, Badge, Theme, ChatMessage, Reaction } from './types';
import Dashboard from './components/Dashboard';
import CrewPage from './components/CrewPage';
import ChatPage from './components/ChatPage';
import LogDecisionModal from './components/LogDecisionModal';
import CreatePollModal from './components/CreatePollModal';
import BoutiqueModal from './components/BoutiqueModal';
import GenerateAvatarModal from './components/GenerateAvatarModal';

const App: React.FC = () => {
    const [user, setUser] = useState<User>(mockUser);
    const [decisions, setDecisions] = useState<Decision[]>(mockDecisions);
    const [polls, setPolls] = useState<Poll[]>(mockPolls);
    const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
    const [activeView, setActiveView] = useState<View>('dashboard');
    const [isLogDecisionModalOpen, setIsLogDecisionModalOpen] = useState<boolean>(false);
    const [isCreatePollModalOpen, setIsCreatePollModalOpen] = useState<boolean>(false);
    const [isBoutiqueModalOpen, setIsBoutiqueModalOpen] = useState<boolean>(false);
    const [isGenerateAvatarModalOpen, setIsGenerateAvatarModalOpen] = useState<boolean>(false);

    useEffect(() => {
        // Apply theme
        const activeTheme = availableThemes.find(t => t.id === user.activeTheme);
        document.body.className = activeTheme?.className || '';
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', activeTheme?.primaryColor || '#ec4899');

        // Check daily streak
        const today = new Date().toDateString();
        const lastVisit = localStorage.getItem('lastVisit');
        const yesterday = new Date(Date.now() - 864e5).toDateString();
        
        if (lastVisit !== today) {
            if (lastVisit === yesterday) {
                setUser(u => ({ ...u, streak: u.streak + 1, points: u.points + 10 }));
                // Simple toast placeholder
                setTimeout(() => alert(`Streak alive! 🔥 You earned 10 bonus Sparkles!`), 500);
            } else if (lastVisit) {
                 setUser(u => ({ ...u, streak: 1 }));
            }
            localStorage.setItem('lastVisit', today);
        }
    }, [user.activeTheme]);

    const awardBadge = useCallback((badge: Omit<Badge, 'date'>) => {
        setUser(prevUser => {
            if (prevUser.badges.some(b => b.name === badge.name)) {
                return prevUser; // Badge already awarded
            }
            const newBadge = { ...badge, date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) };
            // Simple toast placeholder
            alert(`New Trophy! 🏆 You earned the "${badge.name}" trophy!`);
            return {
                ...prevUser,
                badges: [...prevUser.badges, newBadge],
                points: prevUser.points + 20, // Bonus for new badge
            };
        });
    }, []);

    const addDecision = useCallback((newDecision: Omit<Decision, 'id' | 'timestamp'>) => {
        const fullNewDecision = { id: `d${decisions.length + 1}`, timestamp: new Date(), ...newDecision };
        setDecisions(prev => [fullNewDecision, ...prev]);

        // Badge logic
        const now = fullNewDecision.timestamp;
        if (now.getHours() >= 0 && now.getHours() < 4) { // Between midnight and 4am
            awardBadge({ name: 'Night Owl', icon: '🦉' });
        }
        if(newDecision.type === 'food' && decisions.filter(d => d.type === 'food').length === 9) { // 9 existing + 1 new = 10
             awardBadge({ name: 'Gourmet Guru', icon: '👩‍🍳' });
        }

        setIsLogDecisionModalOpen(false);
    }, [decisions.length, awardBadge, decisions]);
    
    const addDecisions = useCallback((newDecisions: Omit<Decision, 'id' | 'timestamp'>[]) => {
        const decisionsToAdd = newDecisions.map((d, i) => ({
            id: `d${decisions.length + i + 1}`,
            timestamp: new Date(),
            ...d
        }));
        setDecisions(prev => [...decisionsToAdd, ...prev]);
        setIsLogDecisionModalOpen(false);
    }, [decisions.length]);

    const handleVote = useCallback((pollId: string, optionId: string) => {
        setPolls(prevPolls => prevPolls.map(poll => {
            if (poll.id === pollId && !poll.voted) {
                const updatedOptions = poll.options.map(option =>
                    option.id === optionId ? { ...option, votes: option.votes + 1 } : option
                );
                return { ...poll, options: updatedOptions, voted: true };
            }
            return poll;
        }));
        setUser(prevUser => ({...prevUser, points: prevUser.points + 5}));
    }, []);
    
    const handleReaction = useCallback((pollId: string, emoji: string) => {
        setPolls(prevPolls => prevPolls.map(p => {
            if (p.id === pollId) {
                // Start with the poll's reactions, or a fresh copy of the defaults to avoid mutation.
                const currentReactions = p.reactions ? p.reactions.map(r => ({...r})) : defaultReactions.map(r => ({...r}));
                
                const reactionIndex = currentReactions.findIndex(r => r.emoji === emoji);
    
                // This should always be found since the UI is built from a consistent source.
                if (reactionIndex > -1) {
                    const reaction = currentReactions[reactionIndex];
                    // Update the reaction object immutably within the new array.
                    currentReactions[reactionIndex] = {
                        ...reaction,
                        count: reaction.reacted ? reaction.count - 1 : reaction.count + 1,
                        reacted: !reaction.reacted,
                    };
                }
                
                return { ...p, reactions: currentReactions };
            }
            return p;
        }));
    }, []);

    const addPoll = useCallback((newPollData: { question: string, options: string[], recipientId: string }) => {
        const newPoll: Poll = {
            id: `p${polls.length + 1}`,
            question: newPollData.question,
            createdBy: user.name,
            recipientId: newPollData.recipientId,
            options: newPollData.options.map((optionText, index) => ({
                id: `p${polls.length + 1}o${index + 1}`,
                text: optionText,
                votes: 0,
            })),
            voted: true,
        };
        setPolls(prev => [newPoll, ...prev]);
        setIsCreatePollModalOpen(false);
    }, [polls.length, user.name]);

    const handleSendMessage = useCallback((text: string) => {
        const newMessage: ChatMessage = {
            id: `m${messages.length + 1}`,
            text,
            sender: { id: user.id, name: user.name, avatarUrl: user.avatarUrl },
            timestamp: new Date(),
        };
        setMessages(prev => [...prev, newMessage]);
    }, [messages.length, user.id, user.name, user.avatarUrl]);

    const handleUnlockTheme = useCallback((theme: Theme) => {
        if (user.points >= theme.cost && !user.unlockedThemes.includes(theme.id)) {
            setUser(prev => ({
                ...prev,
                points: prev.points - theme.cost,
                unlockedThemes: [...prev.unlockedThemes, theme.id],
                activeTheme: theme.id,
            }));
        } else if (user.unlockedThemes.includes(theme.id)) {
            setUser(prev => ({ ...prev, activeTheme: theme.id }));
        }
    }, [user.points, user.unlockedThemes]);
    
    const handleUpdateAvatar = useCallback((newAvatarUrl: string) => {
        setUser(prev => ({ ...prev, avatarUrl: newAvatarUrl }));
        setIsGenerateAvatarModalOpen(false);
    }, []);

    const renderView = () => {
        switch (activeView) {
            case 'dashboard':
                return <Dashboard user={user} decisions={decisions} />;
            case 'crew':
                return <CrewPage polls={polls} onVote={handleVote} onReact={handleReaction} onOpenCreatePollModal={() => setIsCreatePollModalOpen(true)} userId={user.id} />;
            case 'chat':
                return <ChatPage messages={messages} currentUser={user} onSendMessage={handleSendMessage} />;
            case 'profile':
                return <ProfilePage user={user} onOpenBoutique={() => setIsBoutiqueModalOpen(true)} onOpenAvatarModal={() => setIsGenerateAvatarModalOpen(true)} />;
            default:
                return <Dashboard user={user} decisions={decisions} />;
        }
    };

    return (
        <div className="min-h-screen font-sans antialiased text-gray-800 bg-[var(--c-bg)] flex flex-col transition-colors duration-500" style={{ WebkitTapHighlightColor: 'transparent' }}>
            <div className="flex-grow pb-24 overflow-y-auto">
                 <main className="p-4 sm:p-6">
                    {renderView()}
                </main>
            </div>
            
            <div className="fixed inset-x-0 bottom-0 bg-white/80 backdrop-blur-lg border-t border-[var(--c-border)]">
                <nav className="flex justify-around items-center h-20">
                    <NavButton icon="🏡" label="Home" active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
                    <NavButton icon="💖" label="Besties" active={activeView === 'crew'} onClick={() => setActiveView('crew')} />
                    <AddDecisionButton onClick={() => setIsLogDecisionModalOpen(true)} />
                    <NavButton icon="💬" label="Chat" active={activeView === 'chat'} onClick={() => setActiveView('chat')} />
                    <NavButton icon="🎀" label="Me" active={activeView === 'profile'} onClick={() => setActiveView('profile')} />
                </nav>
            </div>
            
            {isLogDecisionModalOpen && <LogDecisionModal onClose={() => setIsLogDecisionModalOpen(false)} onAddDecision={addDecision} onAddDecisions={addDecisions}/>}
            {isCreatePollModalOpen && <CreatePollModal user={user} onClose={() => setIsCreatePollModalOpen(false)} onAddPoll={addPoll} />}
            {isBoutiqueModalOpen && <BoutiqueModal user={user} onClose={() => setIsBoutiqueModalOpen(false)} onUnlockTheme={handleUnlockTheme} />}
            {isGenerateAvatarModalOpen && <GenerateAvatarModal onClose={() => setIsGenerateAvatarModalOpen(false)} onUpdateAvatar={handleUpdateAvatar} />}
        </div>
    );
};

const ProfilePage: React.FC<{ user: User; onOpenBoutique: () => void; onOpenAvatarModal: () => void; }> = ({ user, onOpenBoutique, onOpenAvatarModal }) => (
    <div className="max-w-md mx-auto">
        <div className="bg-[var(--c-surface)] rounded-3xl shadow-lg p-6 text-center">
            <div className="relative w-24 h-24 mx-auto mb-4">
                <img src={user.avatarUrl.startsWith('data:') ? user.avatarUrl : `https://i.pravatar.cc/150?u=${user.id}`} alt={user.name} className="w-24 h-24 rounded-full border-4 border-[var(--c-primary)]" />
                 <button onClick={onOpenAvatarModal} className="absolute bottom-0 right-0 w-8 h-8 bg-[var(--c-primary)] text-white rounded-full flex items-center justify-center shadow-md hover:bg-[var(--c-primary-hover)] transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white">
                    <MagicWandIcon className="w-5 h-5"/>
                </button>
            </div>
            <h1 className="text-3xl text-gray-800">{user.name}</h1>
            <p className="text-[var(--c-text-soft)] text-sm">{user.email}</p>
            <div className="mt-6 flex justify-around items-center">
                <div className="flex flex-col items-center bg-[var(--c-primary-light)] rounded-2xl p-3 w-32">
                    <StarIcon className="w-6 h-6 text-yellow-400 mb-1"/>
                    <span className="text-lg text-[var(--c-primary-dark)] font-bold">{user.points}</span>
                    <span className="text-xs text-[var(--c-primary-dark)]">Sparkles!</span>
                </div>
                 <div className="flex flex-col items-center bg-[var(--c-primary-light)] rounded-2xl p-3 w-32">
                    <span className="text-2xl mb-1">🔥</span>
                    <span className="text-lg text-[var(--c-primary-dark)] font-bold">{user.streak} Day</span>
                    <span className="text-xs text-[var(--c-primary-dark)]">Streak!</span>
                </div>
            </div>
             <button onClick={onOpenBoutique} className="mt-4 w-full bg-[var(--c-primary)] text-white py-3 rounded-2xl hover:bg-[var(--c-primary-hover)] transition-transform transform hover:scale-105">
                ✨ Visit the Boutique ✨
            </button>
        </div>
        <div className="mt-6">
            <h2 className="text-2xl mb-4">Your Fabulous Trophies 🏆</h2>
            <div className="grid grid-cols-3 gap-4 text-center">
                {user.badges.map(badge => (
                    <div key={badge.name} className="bg-[var(--c-surface)] p-4 rounded-2xl shadow-md flex flex-col items-center">
                        <div className="text-4xl transform transition-transform hover:scale-125">{badge.icon}</div>
                        <p className="text-sm mt-2 text-gray-600">{badge.name}</p>
                        <p className="text-xs text-gray-400">{badge.date}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const NavButton: React.FC<{ icon: string; label: string; active: boolean; onClick: () => void }> = ({ icon, label, active, onClick }) => (
    <button onClick={onClick} className={`flex flex-col items-center justify-center w-20 h-16 text-xs transition-all duration-300 ease-in-out focus:outline-none rounded-2xl ${active ? 'text-[var(--c-primary)]' : 'text-[var(--c-text-soft)]'}`}>
         <div className={`flex items-center justify-center p-2 rounded-full transition-colors duration-300 ${active ? 'bg-[var(--c-primary-light)]' : 'bg-transparent'}`}>
            <span className="text-2xl">{icon}</span>
         </div>
        <span className="mt-1">{label}</span>
    </button>
);

const AddDecisionButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
    <button onClick={onClick} className="w-16 h-16 bg-[var(--c-primary)] text-white rounded-full flex items-center justify-center -mt-10 shadow-xl hover:bg-[var(--c-primary-hover)] transition-transform transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[var(--c-primary-light)]">
        <PlusIcon className="w-8 h-8" />
    </button>
);

const PlusIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>;
const StarIcon: React.FC<{className?: string}> = ({className = "w-5 h-5"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>;
const MagicWandIcon: React.FC<{className?: string}> = ({className = "w-5 h-5"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v1.046a1 1 0 01-1.447.894L9.447 3.232a1 1 0 01-.3-.464L8.9 1.447A1 1 0 0110 1c.395 0 .748.232.9.546l.25.618a1 1 0 01.15.3zM5 4.954a1 1 0 011.447-.894l1.106.71a1 1 0 01.3.464l.25 1.321a1 1 0 01-1.996 0l-.25-1.32a1 1 0 01.149-.9zM15 4.954a1 1 0 00-1.447-.894l-1.106.71a1 1 0 00-.3.464l-.25 1.321a1 1 0 001.996 0l.25-1.32a1 1 0 00-.149-.9zM10 18a1 1 0 01-1.447-.894l-.25-1.321a1 1 0 01.3-.464l1.106-.71a1 1 0 011.694 0l1.106.71a1 1 0 01.3.464l.25 1.321A1 1 0 0112 18v-1.046a1 1 0 011.447-.894l1.106.71a1 1 0 01.3.464l.25 1.321a1 1 0 01-1.996 0l-.25-1.32a1 1 0 01-.15-.3l-.25-.618A1 1 0 0110 15c-.395 0-.748.232-.9.546l-.25.618a1 1 0 01-.15.3l-.25 1.32a1 1 0 01-1.996 0l-.25-1.32a1 1 0 01.3-.464l1.106-.71a1 1 0 011.447.894V18zm-7.707-3.707a1 1 0 00-1.414-1.414l-1.414 1.414a1 1 0 101.414 1.414l1.414-1.414zM16.293 8.293a1 1 0 00-1.414 1.414l1.414 1.414a1 1 0 001.414-1.414l-1.414-1.414z" clipRule="evenodd" /></svg>;

export default App;