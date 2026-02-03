'use client';

import { motion } from 'framer-motion';
import Button from '../Button';
import { useState } from 'react';

export default function BuildStepScreen({ step, description, options, onNext }) {
    const [selected, setSelected] = useState(null);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, x: -20 },
        show: { opacity: 1, x: 0 }
    };

    return (
        <div className="flex flex-col h-full p-8 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12 text-center"
            >
                <h2 className="text-4xl font-bold mb-4 gradient-text">{step}</h2>
                <p className="text-xl text-gray-300">{description}</p>
            </motion.div>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="flex flex-col gap-4 mb-12"
            >
                {options.map((opt, i) => (
                    <motion.div
                        key={i}
                        variants={item}
                        onClick={() => setSelected(opt)}
                        className={`
              p-6 rounded-xl border cursor-pointer transition-all duration-300 relative overflow-hidden group
              ${selected === opt
                                ? 'bg-primary/20 border-primary shadow-[0_0_30px_rgba(0,255,157,0.3)]'
                                : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30'}
            `}
                    >
                        <div className={`
              absolute left-0 top-0 bottom-0 w-1 transition-all duration-300
              ${selected === opt ? 'bg-primary' : 'bg-transparent group-hover:bg-white/20'}
            `} />
                        <span className={`text-lg font-medium ${selected === opt ? 'text-primary' : 'text-gray-200'}`}>
                            {opt}
                        </span>
                    </motion.div>
                ))}
            </motion.div>

            <div className="flex justify-center">
                <Button
                    onClick={() => selected && onNext(selected)}
                    className={!selected ? 'opacity-50 cursor-not-allowed' : ''}
                >
                    Confirm Choice
                </Button>
            </div>
        </div>
    );
}
