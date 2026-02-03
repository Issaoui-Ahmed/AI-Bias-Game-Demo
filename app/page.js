'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import HomePage from '@/components/HomePage';
import ImpossibleNeutralityGame from '@/components/ImpossibleNeutralityGame';
import DilemmaGame from '@/components/DilemmaGame';

export default function Home() {
  const [view, setView] = useState('HOME');

  return (
    <AnimatePresence mode="wait">
      {view === 'HOME' && (
        <motion.div
          key="home"
          exit={{ opacity: 0, scale: 0.9 }}
          className="w-full h-full"
        >
          <HomePage onSelectGame={setView} />
        </motion.div>
      )}

      {view === 'NEUTRALITY' && (
        <motion.div
          key="neutrality"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="w-full h-full"
        >
          <ImpossibleNeutralityGame onExit={() => setView('HOME')} />
        </motion.div>
      )}

      {view === 'DILEMMA' && (
        <motion.div
          key="dilemma"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="w-full h-full"
        >
          <DilemmaGame onExit={() => setView('HOME')} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
