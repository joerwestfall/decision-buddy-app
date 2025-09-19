import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage, User } from '../types';

interface ChatPageProps {
    messages: ChatMessage[];
    currentUser: User;
    onSendMessage: (text: string) => void;
}

const ChatPage: React.FC<ChatPageProps> = ({ messages, currentUser, onSendMessage }) => {
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<null | HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = () => {
        if (newMessage.trim()) {
            onSendMessage(newMessage.trim());
            setNewMessage('');
        }
    };
    
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-144px)]">
            <header className="mb-4">
                 <h1 className="text-4xl text-gray-800">Bestie Chat 💬</h1>
                 <p className="text-[var(--c-text-soft)]">Spill the tea!</p>
            </header>
            
            <div className="flex-grow overflow-y-auto pr-2 space-y-4">
                {messages.map(msg => (
                    <ChatMessageItem key={msg.id} message={msg} isCurrentUser={msg.sender.id === currentUser.id} />
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className="mt-4 flex items-center space-x-2">
                <input 
                    type="text"
                    value={newMessage}
                    onChange={e => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Say something nice... ✨"
                    className="w-full p-3 border border-gray-300 rounded-full focus:ring-[var(--c-primary)] focus:border-[var(--c-primary)]"
                />
                <button onClick={handleSend} className="bg-[var(--c-primary)] text-white rounded-full p-3 hover:bg-[var(--c-primary-hover)] transition-transform transform hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
                </button>
            </div>
        </div>
    );
};

const ChatMessageItem: React.FC<{ message: ChatMessage; isCurrentUser: boolean }> = ({ message, isCurrentUser }) => {
    return (
        <div className={`flex items-end gap-2 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
            {!isCurrentUser && (
                <img src={message.sender.avatarUrl} alt={message.sender.name} className="w-8 h-8 rounded-full" />
            )}
            <div className={`max-w-xs md:max-w-md p-3 rounded-2xl ${isCurrentUser ? 'bg-[var(--c-primary)] text-white rounded-br-lg' : 'bg-white shadow-sm rounded-bl-lg'}`}>
                <p className="text-sm">{message.text}</p>
                <p className={`text-xs mt-1 ${isCurrentUser ? 'text-white/70' : 'text-gray-400'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
            </div>
        </div>
    );
};

export default ChatPage;
