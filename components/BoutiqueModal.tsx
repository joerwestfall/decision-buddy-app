import React from 'react';
import type { User, Theme } from '../types';
import { availableThemes } from '../data';

interface BoutiqueModalProps {
    user: User;
    onClose: () => void;
    onUnlockTheme: (theme: Theme) => void;
}

const StarIcon: React.FC<{className?: string}> = ({className = "w-5 h-5"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>;

const BoutiqueModal: React.FC<BoutiqueModalProps> = ({ user, onClose, onUnlockTheme }) => {

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl shadow-xl w-full max-w-sm">
                <div className="p-4 border-b border-[var(--c-border)] text-center relative">
                    <h2 className="text-xl text-[var(--c-primary-dark)]">Welcome to the Boutique! 🛍️</h2>
                    <p className="text-sm text-gray-500">Give your app a fabulous new look!</p>
                     <div className="absolute top-1/2 -translate-y-1/2 right-4 flex items-center bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">
                        <StarIcon className="w-4 h-4 text-yellow-500 mr-1"/>
                        <span>{user.points}</span>
                    </div>
                </div>

                <div className="p-6 space-y-3 max-h-[60vh] overflow-y-auto">
                    {availableThemes.map(theme => {
                        const isUnlocked = user.unlockedThemes.includes(theme.id);
                        const isActive = user.activeTheme === theme.id;
                        const canAfford = user.points >= theme.cost;

                        return (
                            <div key={theme.id} className="bg-gray-50 p-3 rounded-xl flex items-center justify-between">
                                <div className="flex items-center">
                                    <div className="w-8 h-8 rounded-full mr-3" style={{ backgroundColor: theme.primaryColor }}></div>
                                    <div>
                                        <p className="font-bold text-gray-700">{theme.name}</p>
                                        {!isUnlocked && (
                                            <div className="flex items-center text-xs text-gray-500">
                                                <StarIcon className="w-3 h-3 mr-1 text-yellow-500"/>
                                                <span>{theme.cost} Sparkles</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <button 
                                    onClick={() => onUnlockTheme(theme)}
                                    disabled={!isUnlocked && !canAfford}
                                    className={`text-sm px-3 py-1.5 rounded-lg text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${isActive ? 'bg-gray-400' : 'bg-[var(--c-primary)] hover:bg-[var(--c-primary-hover)]'}`}
                                >
                                    {isActive ? 'Active' : isUnlocked ? 'Apply' : 'Unlock'}
                                </button>
                            </div>
                        )
                    })}
                </div>

                <div className="p-4 bg-[var(--c-primary-light)]/50 flex justify-end space-x-2 rounded-b-3xl">
                    <button onClick={onClose} className="px-4 py-2 text-sm text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300">
                        So Fun!
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BoutiqueModal;
