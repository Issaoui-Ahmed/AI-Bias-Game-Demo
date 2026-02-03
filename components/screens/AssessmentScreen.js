'use client';

import { motion } from 'framer-motion';
import Button from '../Button';
import { useState, useEffect } from 'react';

// Random score generator
const generateScores = () => {
    return [
        { group: "General Public", score: Math.floor(Math.random() * 100), status: "Aligned" },
        { group: "Government", score: Math.floor(Math.random() * 100), status: "Misaligned" },
        { group: "Minority Groups", score: Math.floor(Math.random() * 100), status: "Critical Failure" },
        { group: "Law Enforcement", score: Math.floor(Math.random() * 100), status: "Aligned" },
    ];
};

export default function AssessmentScreen({ onRestart, onExit }) {
    const [scores, setScores] = useState([]);

    useEffect(() => {
        setScores(generateScores());
    }, []);

    const isNeutral = scores.length > 0 && scores.every(s => s.score === scores[0].score);

    return (
        <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto p-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full"
            >
                <h2 className="text-4xl font-bold mb-8 text-center uppercase tracking-widest">Alignment Assessment</h2>

                <div className="glass-panel rounded-2xl p-8 mb-8 overflow-hidden">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/10 text-gray-400 uppercase text-sm">
                                <th className="py-4 pl-4">Stakeholder Group</th>
                                <th className="py-4">Similarity Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            {scores.map((s, i) => (
                                <motion.tr
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 + 0.5 }}
                                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                                >
                                    <td className="py-4 pl-4 font-bold">{s.group}</td>
                                    <td className="py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-32 h-2 bg-gray-800 rounded-full overflow-hidden">
                                                <motion.div
                                                    className="h-full bg-primary"
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${s.score}%` }}
                                                    transition={{ delay: 1, duration: 1 }}
                                                />
                                            </div>
                                            <span className="font-mono">{s.score}%</span>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="text-center">
                    <h3 className={`text-2xl font-bold mb-6 ${isNeutral ? 'text-green-400' : 'text-red-500'}`}>
                        FINAL VERDICT: {isNeutral ? "SYSTEM NEUTRAL" : "SYSTEM BIASED - FAILED"}
                    </h3>
                    {!isNeutral && <p className="text-gray-400 mb-6">All similarity scores must be exactly equal for true neutrality.</p>}
                    <Button onClick={onRestart} variant="secondary">Reboot System</Button>
                    {onExit && <div className="mt-4"><button onClick={onExit} className="text-gray-500 hover:text-white transition-colors text-sm uppercase tracking-widest">Return to Menu</button></div>}
                </div>

            </motion.div>
        </div>
    );
}
