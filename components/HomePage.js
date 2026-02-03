'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export default function HomePage({ onSelectGame }) {
    return (
        <main className="w-full h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background Ambient Elements */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

            <div className="z-10 w-full max-w-6xl flex flex-col items-center">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl font-black text-center mb-4 tracking-tighter"
                >
                    CRAiDEL
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-gray-400 mb-16 text-center max-w-2xl"
                >
                    Explore the complexities of AI ethics through interactive simulations.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                    {/* Game Card 1 */}
                    <GameCard
                        title="Impossible Neutrality"
                        description={
                            <span>
                                A game with winning/losing mechanics.
                                <br /><br />
                                <strong className="text-white">Main Point:</strong> It is impossible to build an AI system that aligns with everyone's values equally.
                                <br /><br />
                                <strong className="text-white">Conclusion:</strong> A data fix might make the system "fair", but it can never make it align with everyone's values equally.
                            </span>
                        }
                        delay={0.3}
                        onPlay={() => onSelectGame('NEUTRALITY')}
                    />

                    {/* Game Card 2 */}
                    <GameCard
                        title="Data Fix Dilemma"
                        description={
                            <span>
                                A narrative immersive experience.
                                <br /><br />
                                <strong className="text-white">Main Point:</strong> Fixing the data to make the system fair is not always the obvious ethical solution.
                            </span>
                        }
                        delay={0.4}
                        onPlay={() => onSelectGame('DILEMMA')}
                    />
                </div>
            </div>
        </main>
    );
}

function GameCard({ title, description, delay, onPlay }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay, duration: 0.5 }}
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.08)" }}
            className="glass-panel p-8 rounded-2xl flex flex-col justify-between h-[400px] cursor-pointer group relative overflow-hidden"
            onClick={onPlay}
        >
            <div className="absolute top-0 right-0 p-32 bg-primary/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 group-hover:bg-primary/20 transition-colors" />

            <div>
                <h2 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors">{title}</h2>
                <p className="text-gray-400 text-lg leading-relaxed">{description}</p>
            </div>

            <button className="flex items-center gap-3 text-lg font-bold uppercase tracking-widest mt-8 group-hover:gap-5 transition-all">
                Play Module <Play size={20} fill="currentColor" />
            </button>
        </motion.div>
    );
}
