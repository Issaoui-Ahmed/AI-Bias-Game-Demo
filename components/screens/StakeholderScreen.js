'use client';

import { motion } from 'framer-motion';
import Button from '../Button';
import RadarChart from '../RadarChart'; // Assuming in parent folder

const STAKEHOLDERS = [
    {
        id: 1,
        name: "General Public",
        description: "Concerned with safety but fears overreach.",
        values: [
            { subject: 'Privacy', A: 80, fullMark: 100 },
            { subject: 'Safety', A: 90, fullMark: 100 },
            { subject: 'Fairness', A: 85, fullMark: 100 },
            { subject: 'Efficiency', A: 50, fullMark: 100 },
            { subject: 'Transparency', A: 70, fullMark: 100 },
        ],
        color: "#00f0ff"
    },
    {
        id: 2,
        name: "Government",
        description: "Prioritizes national security and order.",
        values: [
            { subject: 'Privacy', A: 40, fullMark: 100 },
            { subject: 'Safety', A: 100, fullMark: 100 },
            { subject: 'Fairness', A: 60, fullMark: 100 },
            { subject: 'Efficiency', A: 95, fullMark: 100 },
            { subject: 'Transparency', A: 40, fullMark: 100 },
        ],
        color: "#ff0055"
    },
    {
        id: 3,
        name: "Minority Advocacy Groups",
        description: "Points out systemic bias and harm.",
        values: [
            { subject: 'Privacy', A: 90, fullMark: 100 },
            { subject: 'Safety', A: 60, fullMark: 100 },
            { subject: 'Fairness', A: 100, fullMark: 100 },
            { subject: 'Efficiency', A: 30, fullMark: 100 },
            { subject: 'Transparency', A: 90, fullMark: 100 },
        ],
        color: "#eecf00"
    },
    {
        id: 4,
        name: "Law Enforcement",
        description: "Needs effective tools to stop crime.",
        values: [
            { subject: 'Privacy', A: 30, fullMark: 100 },
            { subject: 'Safety', A: 95, fullMark: 100 },
            { subject: 'Fairness', A: 50, fullMark: 100 },
            { subject: 'Efficiency', A: 90, fullMark: 100 },
            { subject: 'Transparency', A: 30, fullMark: 100 },
        ],
        color: "#7000ff"
    }
];

export default function StakeholderScreen({ onNext }) {
    return (
        <div className="flex flex-col h-full p-4 relative">
            <div className="text-center mb-6">
                <h2 className="text-3xl font-bold uppercase tracking-widest text-glow">Stakeholder Scan</h2>
                <p className="text-gray-400">Analyze the value profiles. Your goal: Total Neutrality.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 overflow-y-auto pb-8">
                {STAKEHOLDERS.map((s, index) => (
                    <motion.div
                        key={s.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-panel p-4 rounded-xl flex flex-col items-center hover:border-primary/50 transition-colors"
                    >
                        <h3 className="text-xl font-bold mb-1" style={{ color: s.color }}>{s.name}</h3>
                        <p className="text-xs text-gray-400 mb-4 h-8 text-center">{s.description}</p>
                        <div className="w-full h-48">
                            <RadarChart data={s.values} color={s.color} />
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="flex justify-center mt-6">
                <Button onClick={onNext} variant="primary">Begin System Design</Button>
            </div>
        </div>
    );
}
