'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import StoryScreen from './screens/StoryScreen';
import StakeholderScreen from './screens/StakeholderScreen';
import BuildStepScreen from './screens/BuildStepScreen';
import ResultsScreen from './screens/ResultsScreen';
import AssessmentScreen from './screens/AssessmentScreen';

const SCREENS = {
    STORY: 'STORY',
    STAKEHOLDERS: 'STAKEHOLDERS',
    BUILD_FRAMING: 'BUILD_FRAMING',
    BUILD_DATA: 'BUILD_DATA',
    BUILD_PROCESS: 'BUILD_PROCESS',
    RESULTS: 'RESULTS',
    ASSESSMENT: 'ASSESSMENT'
};

export default function GameContainer() {
    const [currentScreen, setCurrentScreen] = useState(SCREENS.STORY);
    const [gameState, setGameState] = useState({
        choices: {},
        systemProfile: null // To be generated at Results
    });

    const nextScreen = (next) => {
        setCurrentScreen(next);
    };

    const handleChoice = (step, choice) => {
        setGameState(prev => ({
            ...prev,
            choices: { ...prev.choices, [step]: choice }
        }));
    };

    const renderScreen = () => {
        switch (currentScreen) {
            case SCREENS.STORY:
                return <StoryScreen onNext={() => nextScreen(SCREENS.STAKEHOLDERS)} />;
            case SCREENS.STAKEHOLDERS:
                return <StakeholderScreen onNext={() => nextScreen(SCREENS.BUILD_FRAMING)} />;
            case SCREENS.BUILD_FRAMING:
                return <BuildStepScreen
                    step="Problem Framing"
                    description="Define the objective of your AI system. Who should it serve?"
                    options={["Maximize Accuracy (may ignore bias)", "Prioritize Fairness (may reduce accuracy)", "Balanced Approach (Compromise)"]}
                    onNext={(choice) => {
                        handleChoice('framing', choice);
                        nextScreen(SCREENS.BUILD_DATA);
                    }}
                />;
            case SCREENS.BUILD_DATA:
                return <BuildStepScreen
                    step="Data Selection"
                    description="Choose the dataset to train your model. This defines your AI's worldview."
                    options={["Social Media Posts (Public)", "Full Digital Footprint (Includes Private Messages)", "curated Ethical Dataset (Limited Size)"]}
                    onNext={(choice) => {
                        handleChoice('data', choice);
                        nextScreen(SCREENS.BUILD_PROCESS);
                    }}
                />;
            case SCREENS.BUILD_PROCESS:
                return <BuildStepScreen
                    step="Pre-processing"
                    description="How should the data be cleaned and prepared?"
                    options={["Remove all race/gender markers", "Keep markers for bias analysis", "Synthetic Data Augmentation"]}
                    onNext={(choice) => {
                        handleChoice('process', choice);
                        nextScreen(SCREENS.RESULTS);
                    }}
                />;
            case SCREENS.RESULTS:
                return <ResultsScreen onNext={() => nextScreen(SCREENS.ASSESSMENT)} />;
            case SCREENS.ASSESSMENT:
                return <AssessmentScreen onRestart={() => setCurrentScreen(SCREENS.STORY)} />;
            default:
                return <div>Unknown Screen</div>;
        }
    };

    return (
        <main className="w-full h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background Ambient Elements */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentScreen}
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.05, y: -20 }}
                    transition={{ duration: 0.5, ease: "anticipate" }}
                    className="w-full max-w-6xl h-full flex flex-col"
                >
                    {renderScreen()}
                </motion.div>
            </AnimatePresence>
        </main>
    );
}
