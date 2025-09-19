import React, { useMemo, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { User, Decision } from '../types';
import VibeCheckModal from './VibeCheckModal';

interface DashboardProps {
    user: User;
    decisions: Decision[];
}

const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
    </svg>
);

const Dashboard: React.FC<DashboardProps> = ({ user, decisions }) => {
    const [isVibeCheckOpen, setIsVibeCheckOpen] = useState(false);

    const decisionCountToday = useMemo(() => {
        const today = new Date().toDateString();
        return decisions.filter(d => d.timestamp.toDateString() === today).length;
    }, [decisions]);
    
    const isSpike = decisionCountToday > 5; // Simple logic for flagging a spike

    const chartData = useMemo(() => {
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const data: { name: string; decisions: number }[] = days.map(day => ({ name: day, decisions: 0 }));
        
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 6);

        decisions.forEach(decision => {
            if (decision.timestamp >= oneWeekAgo) {
                const dayIndex = decision.timestamp.getDay();
                data[dayIndex].decisions++;
            }
        });
        return data;
    }, [decisions]);

    return (
        <>
        <div className="space-y-6">
            <header>
                <h1 className="text-4xl text-gray-800">Hey Gorgeous {user.name}! 💖</h1>
                <p className="text-[var(--c-text-soft)]">You've made {decisionCountToday} super choices! 🌟</p>
            </header>

            {isSpike && (
                <div className="bg-sky-100 border-l-4 border-sky-400 text-sky-800 p-4 rounded-r-2xl" role="alert">
                    <p className="font-extrabold">Easy there, superstar! 😵‍💫</p>
                    <p>Your brain is sparkling so bright! Time to ask your besties for a little help? 💖</p>
                </div>
            )}
            
            <button onClick={() => setIsVibeCheckOpen(true)} className="w-full bg-white p-4 rounded-2xl shadow-lg flex items-center text-left hover:bg-gray-50 transition-all transform hover:scale-105">
                <span className="text-4xl mr-4">🔮</span>
                <div>
                    <h2 className="font-bold text-lg text-gray-800">Vibe Check ✨</h2>
                    <p className="text-sm text-gray-500">Feeling stuck? Let our Magic AI give you a fun suggestion!</p>
                </div>
            </button>


            <div className="bg-white p-6 rounded-3xl shadow-lg">
                <h2 className="text-lg mb-2">Your Weekly Awesome-ness ✨</h2>
                 <div style={{ width: '100%', height: 200 }}>
                    <ResponsiveContainer>
                        <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" tick={{ fill: '#6B7280', fontSize: 14 }} axisLine={false} tickLine={false} />
                            <YAxis allowDecimals={false} tick={{ fill: '#6B7280', fontSize: 14 }} axisLine={false} tickLine={false} />
                            <Tooltip cursor={{fill: 'rgba(236, 72, 153, 0.2)'}} contentStyle={{borderRadius: '1rem', border: 'none', boxShadow: '0 4px 14px 0 rgba(0,0,0,0.1)'}} />
                            <Bar dataKey="decisions" name="Choices" fill="var(--c-primary)" radius={[10, 10, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div>
                <h2 className="text-lg mb-2">Latest & Greatest Choices 👇</h2>
                <div className="space-y-3">
                    {decisions.slice(0, 5).map(decision => (
                        <DecisionCard key={decision.id} decision={decision} />
                    ))}
                </div>
            </div>
        </div>
        {isVibeCheckOpen && <VibeCheckModal onClose={() => setIsVibeCheckOpen(false)} />}
        </>
    );
};

const DecisionCard: React.FC<{ decision: Decision }> = ({ decision }) => {
    const getIcon = (type: Decision['type']) => {
        switch (type) {
            case 'food': return '🍰';
            case 'outfit': return '👗';
            case 'task': return '💅';
            default: return '💭';
        }
    };

    return (
        <div className="bg-white p-4 rounded-2xl shadow-md flex items-center">
            <div className="text-3xl mr-4">{getIcon(decision.type)}</div>
            <div className="flex-grow">
                <p className="text-gray-700">{decision.description}</p>
                <p className="text-xs text-gray-400">{decision.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
            <div className="flex items-center space-x-1">
                {[...Array(decision.energyCost)].map((_, i) => <HeartIcon key={i} className="w-4 h-4 text-[var(--c-primary)]" />)}
                {[...Array(3 - decision.energyCost)].map((_, i) => <HeartIcon key={i} className="w-4 h-4 text-gray-200" />)}
            </div>
        </div>
    );
};


export default Dashboard;