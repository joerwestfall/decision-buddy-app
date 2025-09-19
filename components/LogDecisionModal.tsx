import React, { useState, useCallback } from 'react';
import { parseDecisionsWithAI } from '../services/geminiService';
import type { Decision } from '../types';

interface LogDecisionModalProps {
    onClose: () => void;
    onAddDecision: (decision: Omit<Decision, 'id' | 'timestamp'>) => void;
    onAddDecisions: (decisions: Omit<Decision, 'id' | 'timestamp'>[]) => void;
}

const LogDecisionModal: React.FC<LogDecisionModalProps> = ({ onClose, onAddDecision, onAddDecisions }) => {
    const [mode, setMode] = useState<'manual' | 'ai'>('manual');
    const [description, setDescription] = useState('');
    const [type, setType] = useState<Decision['type']>('other');
    const [energy, setEnergy] = useState<Decision['energyCost']>(2);
    const [aiInput, setAiInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = () => {
        if (!description) return;
        onAddDecision({ description, type, energyCost: energy });
    };

    const handleAiSubmit = useCallback(async () => {
        if (!aiInput) return;
        setIsLoading(true);
        try {
            const parsedDecisions = await parseDecisionsWithAI(aiInput);
            if (parsedDecisions.length > 0) {
                onAddDecisions(parsedDecisions);
            }
        } catch (error) {
            console.error("Error parsing decisions with AI:", error);
            alert("Sorry, I couldn't understand that. Please try rephrasing.");
        } finally {
            setIsLoading(false);
        }
    }, [aiInput, onAddDecisions]);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl shadow-xl w-full max-w-sm">
                <div className="p-4 border-b border-[var(--c-border)]">
                    <div className="flex justify-center bg-[var(--c-primary-light)] rounded-xl p-1">
                        <button onClick={() => setMode('manual')} className={`w-1/2 py-2 text-sm rounded-lg transition-colors ${mode === 'manual' ? 'bg-white shadow' : 'text-gray-500'}`}>One by One</button>
                        <button onClick={() => setMode('ai')} className={`w-1/2 py-2 text-sm rounded-lg transition-colors ${mode === 'ai' ? 'bg-white shadow' : 'text-gray-500'}`}>Magic AI ✨</button>
                    </div>
                </div>

                {mode === 'manual' ? (
                    <div className="p-6 space-y-4">
                        <div>
                            <label className="text-sm text-gray-700">What amazing choice did you make?</label>
                            <input type="text" value={description} onChange={e => setDescription(e.target.value)} placeholder="e.g., I ate a yummy cupcake 🧁" className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-[var(--c-primary)] focus:border-[var(--c-primary)]" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-700">What kind of choice was it?</label>
                            <div className="flex space-x-2 mt-1">
                                <CategoryButton selected={type === 'food'} onClick={() => setType('food')}>🍰 Food</CategoryButton>
                                <CategoryButton selected={type === 'outfit'} onClick={() => setType('outfit')}>👗 Outfit</CategoryButton>
                                <CategoryButton selected={type === 'task'} onClick={() => setType('task')}>💅 Task</CategoryButton>
                                <CategoryButton selected={type === 'other'} onClick={() => setType('other')}>💭 Other</CategoryButton>
                            </div>
                        </div>
                        <div>
                             <label className="text-sm text-gray-700">Brain Sparkle Used ✨</label>
                             <div className="flex justify-between items-center mt-1 text-xs text-gray-500 px-1">
                                <span>A little</span>
                                <span>Some</span>
                                <span>Lots!</span>
                             </div>
                             <input type="range" min="1" max="3" step="1" value={energy} onChange={e => setEnergy(parseInt(e.target.value, 10) as Decision['energyCost'])} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[var(--c-primary)]" />
                        </div>
                    </div>
                ) : (
                    <div className="p-6 space-y-4">
                        <label className="text-sm text-gray-700">Tell me all about your choices! ✍️</label>
                        <textarea value={aiInput} onChange={e => setAiInput(e.target.value)} rows={3} placeholder="e.g., I picked my fave pink dress & got sparkly nails! 💅" className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-[var(--c-primary)] focus:border-[var(--c-primary)]"></textarea>
                         <p className="text-xs text-gray-500">Our magical AI will sort it all for you! 🧙‍♀️✨</p>
                    </div>
                )}
                
                <div className="p-4 bg-[var(--c-primary-light)]/50 flex justify-end space-x-2 rounded-b-3xl">
                    <button onClick={onClose} className="px-4 py-2 text-sm text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300">Go Back</button>
                    <button onClick={mode === 'manual' ? handleSubmit : handleAiSubmit} disabled={isLoading} className="px-4 py-2 text-sm text-white bg-[var(--c-primary)] rounded-lg hover:bg-[var(--c-primary-hover)] disabled:bg-opacity-50">
                        {isLoading ? 'Making magic...' : 'Add Choice! 🎉'}
                    </button>
                </div>
            </div>
        </div>
    );
};

const CategoryButton: React.FC<{ selected: boolean, onClick: () => void, children: React.ReactNode }> = ({ selected, onClick, children }) => (
    <button onClick={onClick} className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${selected ? 'bg-[var(--c-primary)] text-white border-[var(--c-primary)]' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-100'}`}>
        {children}
    </button>
);

export default LogDecisionModal;