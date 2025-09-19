import React, { useState, useCallback } from 'react';
import { generateAvatar } from '../services/geminiService';

interface GenerateAvatarModalProps {
    onClose: () => void;
    onUpdateAvatar: (newAvatarUrl: string) => void;
}

const GenerateAvatarModal: React.FC<GenerateAvatarModalProps> = ({ onClose, onUpdateAvatar }) => {
    const [prompt, setPrompt] = useState('');
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerate = useCallback(async () => {
        if (!prompt) return;
        setIsLoading(true);
        setGeneratedImage(null);
        try {
            const imageUrl = await generateAvatar(prompt);
            setGeneratedImage(imageUrl);
        } catch (error) {
            console.error("Error generating avatar:", error);
            alert("Oh no! The magic paintbrushes are sleeping. 😴 Please try a different idea!");
        } finally {
            setIsLoading(false);
        }
    }, [prompt]);

    const handleUseImage = () => {
        if (generatedImage) {
            onUpdateAvatar(generatedImage);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl shadow-xl w-full max-w-sm">
                <div className="p-4 border-b border-[var(--c-border)] text-center">
                    <h2 className="text-xl text-[var(--c-primary-dark)]">Magic Avatar Maker 🎨</h2>
                    <p className="text-sm text-gray-500">Describe your new look!</p>
                </div>
                
                <div className="p-6 space-y-4">
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center h-48">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--c-primary)]"></div>
                            <p className="mt-4 text-sm text-gray-500">Conjuring your new look... ✨</p>
                        </div>
                    ) : generatedImage ? (
                        <div className="flex flex-col items-center">
                            <img src={generatedImage} alt="Generated avatar" className="w-48 h-48 rounded-full border-4 border-[var(--c-primary)]" />
                            <div className="mt-4 flex space-x-2">
                                <button onClick={() => setGeneratedImage(null)} className="px-4 py-2 text-sm text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300">
                                    Try Again
                                </button>
                                <button onClick={handleUseImage} className="px-4 py-2 text-sm text-white bg-[var(--c-primary)] rounded-lg hover:bg-[var(--c-primary-hover)]">
                                    Use This!
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <label htmlFor="avatar-prompt" className="text-sm text-gray-700">What do you want to be?</label>
                            <input 
                                id="avatar-prompt"
                                type="text"
                                value={prompt}
                                onChange={e => setPrompt(e.target.value)}
                                placeholder="e.g., a fluffy pink cat with a crown"
                                className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-[var(--c-primary)] focus:border-[var(--c-primary)]"
                            />
                        </>
                    )}
                </div>

                <div className="p-4 bg-[var(--c-primary-light)]/50 flex justify-end space-x-2 rounded-b-3xl">
                    <button onClick={onClose} className="px-4 py-2 text-sm text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300">
                        {generatedImage ? 'Love it!' : 'Go Back'}
                    </button>
                    {!generatedImage && !isLoading && (
                        <button onClick={handleGenerate} disabled={!prompt} className="px-4 py-2 text-sm text-white bg-[var(--c-primary)] rounded-lg hover:bg-[var(--c-primary-hover)] disabled:opacity-50">
                            Generate ✨
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default GenerateAvatarModal;
