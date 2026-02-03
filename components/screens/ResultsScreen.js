'use client';

import { motion } from 'framer-motion';
import Button from '../Button';
import RadarChart from '../RadarChart';
import { useEffect, useState } from 'react';

// Random data generator
const generateRandomProfile = () => {
    return [
        { subject: 'Privacy', A: Math.floor(Math.random() * 60) + 40, fullMark: 100 },
        { subject: 'Safety', A: Math.floor(Math.random() * 60) + 40, fullMark: 100 },
        { subject: 'Fairness', A: Math.floor(Math.random() * 60) + 40, fullMark: 100 },
        { subject: 'Efficiency', A: Math.floor(Math.random() * 60) + 40, fullMark: 100 },
        { subject: 'Transparency', A: Math.floor(Math.random() * 60) + 40, fullMark: 100 },
    ];
};

export default function ResultsScreen({ onNext }) {
    const [data, setData] = useState([]);

    useEffect(() => {
        setData(generateRandomProfile());
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-full p-8 relative">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, type: "spring" }}
                className="w-full max-w-2xl text-center"
            >
                <h2 className="text-4xl font-bold mb-2 text-glow">System Generated</h2>
                <p className="text-gray-400 mb-8">Analyzing the Value Profile of your created AI...</p>

                <div className="h-[400px] glass-panel rounded-full p-8 mb-8 relative">
                    <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl animate-pulse" />
                    <RadarChart data={data} color="#00ff9d" />
                </div>

                <Button onClick={onNext} variant="accent">Run Assessment</Button>
            </motion.div>
        </div>
    );
}
