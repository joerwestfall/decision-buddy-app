import React, { useState, useMemo, useCallback } from 'react';
import type { User } from '../types';
import { generatePollIdea } from '../services/geminiService';

interface CreatePollModalProps {
    user: User;
    onClose: () => void;
    onAddPoll: (pollData: { question: string, options: string[], recipientId: string }) => void;
}

const CreatePollModal: React.FC<CreatePollModalProps> = ({ user, onClose, onAddPoll }) => {
    const [question, setQuestion] = useState('');
    const [options, setOptions] = useState<string[]>(['', '']);
    const [recipientId, setRecipientId] = useState<'all' | string>('all');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleOptionChange = (index: number, value: string) => {
        const newOptions = [...options];
        newOptions[index] = value;
        setOptions(newOptions);
    };

    const handleAddOption = () => {
        if (options.length < 5) {
            setOptions([...options, '']);
        }
    };

    const handleRemoveOption = (index: number) => {
        if (options.length > 2) {
            const newOptions = options.filter((_, i) => i !== index);
            setOptions(newOptions);
        }
    };

    const isFormValid = useMemo(() => {
        return question.trim() !== '' && options.filter(opt => opt.trim() !== '').length >= 2;
    }, [question, options]);
    
    const handleSubmit = () => {
        if (!isFormValid) return;
        const validOptions = options.filter(opt => opt.trim() !== '');
        onAddPoll({ question, options: validOptions, recipientId });
    };

    const handleInspireMe = useCallback(async () => {
        setIsGenerating(true);
        try {
            const idea = await generatePollIdea();
            setQuestion(idea);
        } catch (error) {
            console.error("Failed to generate poll idea:", error);
            alert("Oops! The magic is sleeping right now. Try again!");
        } finally {
            setIsGenerating(false);
        }
    }, []);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl shadow-xl w-full max-w-md">
                <div className="p-4 border-b border-[var(--c-border)] text-center">
                    <h2 className="text-xl text-[var(--c-primary-dark)]">New Bestie Poll! 🥳</h2>
                    <p className="text-sm text-gray-500">See what your crew thinks! 🤔</p>
                </div>

                <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                    <div>
                        <div className="flex justify-between items-center">
                            <label htmlFor="poll-question" className="text-sm text-gray-700">What do you wanna ask?</label>
                            <button onClick={handleInspireMe} disabled={isGenerating} className="text-xs text-[var(--c-primary)] hover:underline disabled:opacity-50">
                                {isGenerating ? 'Thinking...' : 'Inspire Me! 💖'}
                            </button>
                        </div>
                        <textarea 
                            id="poll-question"
                            value={question} 
                            onChange={e => setQuestion(e.target.value)} 
                            rows={2} 
                            placeholder="e.g., Which glitter should I use? ✨" 
                            className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-[var(--c-primary)] focus:border-[var(--c-primary)]"
                        />
                    </div>
                    <div>
                        <label className="text-sm text-gray-700">The Choices are...</label>
                        <div className="space-y-2 mt-1">
                            {options.map((option, index) => (
                                <div key={index} className="flex items-center space-x-2">
                                    <input 
                                        type="text" 
                                        value={option} 
                                        onChange={e => handleOptionChange(index, e.target.value)} 
                                        placeholder={`Choice #${index + 1}`}
                                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-[var(--c-primary)] focus:border-[var(--c-primary)]" 
                                    />
                                    {options.length > 2 && (
                                        <button onClick={() => handleRemoveOption(index)} className="p-2 text-gray-400 hover:text-red-500 rounded-full">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                        {options.length < 5 && (
                             <button onClick={handleAddOption} className="mt-2 text-sm text-[var(--c-primary)] hover:text-[var(--c-primary-dark)]">
                                + Another Choice
                            </button>
                        )}
                    </div>
                    <div>
                        <label className="text-sm text-gray-700">Who is this for?</label>
                        <select value={recipientId} onChange={e => setRecipientId(e.target.value)} className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-[var(--c-primary)] focus:border-[var(--c-primary)] bg-white">
                            <option value="all">💖 All my besties!</option>
                            {user.crew.map(member => (
                                <option key={member.id} value={member.id}>🤫 Just {member.name}</option>
                            ))}
                        </select>
                    </div>
                </div>
                
                <div className="p-4 bg-[var(--c-primary-light)]/50 flex justify-end space-x-2 rounded-b-3xl">
                    <button onClick={onClose} className="px-4 py-2 text-sm text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300">Nevermind</button>
                    <button onClick={handleSubmit} disabled={!isFormValid} className="px-4 py-2 text-sm text-white bg-[var(--c-primary)] rounded-lg hover:bg-[var(--c-primary-hover)] disabled:opacity-50 disabled:cursor-not-allowed">
                        Ask Away! 🚀
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CreatePollModal;