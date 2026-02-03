'use client';

import { motion } from 'framer-motion';

export default function Button({ children, onClick, className = "", variant = "primary" }) {
    const baseClasses = "px-8 py-3 rounded-full font-bold uppercase tracking-widest transition-all duration-300 transform active:scale-95";

    const variants = {
        primary: "bg-transparent border-2 border-primary text-primary hover:bg-primary/20 hover:shadow-[0_0_20px_rgba(0,255,157,0.4)]",
        secondary: "bg-white/5 border border-white/10 text-white hover:bg-white/10",
        accent: "bg-accent text-black border-2 border-accent hover:opacity-80 hover:shadow-[0_0_20px_rgba(0,240,255,0.6)]"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={`${baseClasses} ${variants[variant] || variants.primary} ${className}`}
        >
            {children}
        </motion.button>
    );
}
