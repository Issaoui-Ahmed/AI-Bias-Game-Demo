'use client';

import { motion } from 'framer-motion';
import Button from '../Button';

export default function NarrativeScreen({ title, content, onNext, actionLabel = "Continue" }) {
    // Ensure content is an array for paragraph mapping
    const paragraphs = Array.isArray(content) ? content : [content];

    return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center relative z-10 glass-panel rounded-3xl m-4 max-w-4xl w-full">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="w-full flex flex-col h-full max-h-[80vh]"
            >
                {title && (
                    <h1 className="text-4xl md:text-5xl font-bold mb-8 gradient-text uppercase tracking-tighter shrink-0">
                        {title}
                    </h1>
                )}

                <div className="flex-1 overflow-y-auto pr-4 text-justify scrollbar-thin mb-8">
                    {paragraphs.map((para, i) => (
                        <motion.p
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + (i * 0.2) }}
                            className="text-lg md:text-xl leading-relaxed text-gray-300 mb-6 last:mb-0"
                        >
                            {para}
                        </motion.p>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + (paragraphs.length * 0.2) }}
                    className="shrink-0"
                >
                    <Button onClick={onNext} variant="primary">{actionLabel}</Button>
                </motion.div>
            </motion.div>
        </div>
    );
}
