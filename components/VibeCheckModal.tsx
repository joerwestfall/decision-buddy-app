import React, { useState, useCallback } from 'react';
import { getVibeSuggestions } from '../services/geminiService';

interface VibeCheckModalProps {
    onClose: () => void;
}

const VibeCheckModal: React.FC<VibeCheckModalProps> = ({ onClose }) => {
    const [vibe, setVibe] = useState('');
    const [result, setResult] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = useCallback(async () => {
        if (!vibe) return;
        setIsLoading(true);
        setResult('');
        try {
            const suggestions = await getVibeSuggestions(vibe);
            setResult(suggestions);
        } catch (error) {
            console.error("Error getting vibe suggestions:", error);
            setResult("Oh no! My magic crystal ball is a bit foggy. 😵‍💫 Please try again!");
        } finally {
            setIsLoading(false);
        }
    }, [vibe]);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl shadow-xl w-full max-w-sm">
                <div className="p-4 border-b border-[var(--c-border)] text-center">
                    <h2 className="text-xl text-[var(--c-primary-dark)]">Magic Vibe Check 🔮</h2>
                    <p className="text-sm text-gray-500">Tell me your vibe, I'll find you a sign!</p>
                </div>
                
                <div className="p-6 space-y-4">
                    {!result ? (
                        <>
                            <label htmlFor="vibe-input" className="text-sm text-gray-700">How are you feeling right now?</label>
                            <input 
                                id="vibe-input"
                                type="text"
                                value={vibe}
                                onChange={e => setVibe(e.target.value)}
                                placeholder="e.g., cozy, adventurous, sparkly..."
                                className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-[var(--c-primary)] focus:border-[var(--c-primary)]"
                            />
                        </>
                    ) : (
                        <div className="bg-[var(--c-primary-light)]/60 p-4 rounded-xl text-sm text-[var(--c-primary-dark)] whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: result.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}>
                        </div>
                    )}
                </div>

                <div className="p-4 bg-[var(--c-primary-light)]/50 flex justify-end space-x-2 rounded-b-3xl">
                    <button onClick={onClose} className="px-4 py-2 text-sm text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300">
                        {result ? 'So Cute!' : 'Go Back'}
                    </button>
                    {!result && (
                        <button onClick={handleSubmit} disabled={isLoading || !vibe} className="px-4 py-2 text-sm text-white bg-[var(--c-primary)] rounded-lg hover:bg-[var(--c-primary-hover)] disabled:opacity-50">
                            {isLoading ? 'Consulting stars...' : 'Get Suggestion! ✨'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VibeCheckModal;
