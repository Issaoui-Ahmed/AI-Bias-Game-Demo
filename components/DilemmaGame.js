'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import NarrativeScreen from './screens/NarrativeScreen';
import Button from './Button';
import { AlertTriangle, CheckCircle, ShieldAlert, Scale } from 'lucide-react';

const STEPS = {
    INTRO_JOB: 'INTRO_JOB',
    FIRST_ASSIGNMENT: 'FIRST_ASSIGNMENT',
    FIRST_AUDIT: 'FIRST_AUDIT', // Gender bias found
    FIRST_FIX_CHOICE: 'FIRST_FIX_CHOICE',
    FIRST_SUCCESS: 'FIRST_SUCCESS',
    NEW_MISSION: 'NEW_MISSION',
    SECOND_AUDIT_START: 'SECOND_AUDIT_START',
    SECOND_AUDIT_RESULT: 'SECOND_AUDIT_RESULT', // Racial bias found
    SECOND_FIX_TRAP: 'SECOND_FIX_TRAP', // User applies same fix
    FALLOUT: 'FALLOUT', // Consequences
    THE_DILEMMA: 'THE_DILEMMA',
    JUSTIFICATION: 'JUSTIFICATION',
    CONCLUSION: 'CONCLUSION'
};

export default function DilemmaGame({ onExit }) {
    const [currentStep, setCurrentStep] = useState(STEPS.INTRO_JOB);
    const [finalChoice, setFinalChoice] = useState(null);
    const [justification, setJustification] = useState('');

    const next = (step) => setCurrentStep(step);

    const renderContent = () => {
        switch (currentStep) {
            case STEPS.INTRO_JOB:
                return <NarrativeScreen
                    title="The Rising Star"
                    content={[
                        "You are a newly minted AI Ethicist, fresh out of the top program in the country. Your thesis on 'Algorithmic Fairness' has caught the eye of NeoTech, a fast-growing startup disrupting the HR industry.",
                        "They offer you a lead role. The pay is incredible, but the responsibility is massive: Ensure their AI products are fair and unbiased."
                    ]}
                    actionLabel="Accept the Job"
                    onNext={() => next(STEPS.FIRST_ASSIGNMENT)}
                />;

            case STEPS.FIRST_ASSIGNMENT:
                return <NarrativeScreen
                    title="Day 1: HireSmart"
                    content={[
                        "Your first assignment is 'HireSmart', an automated resume screening tool used by Fortune 500 companies.",
                        "Engineers claim it's 'purely meritocratic', trained on 10 years of successful hiring data.",
                        "Your job: Audit the system before the next major release."
                    ]}
                    actionLabel="Run Bias Audit"
                    onNext={() => next(STEPS.FIRST_AUDIT)}
                />;

            case STEPS.FIRST_AUDIT:
                return (
                    <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto p-8 text-center glass-panel rounded-3xl">
                        <AlertTriangle className="text-yellow-500 w-16 h-16 mb-6" />
                        <h2 className="text-3xl font-bold mb-4">Audit Results: BIAS DETECTED</h2>
                        <div className="bg-black/30 p-6 rounded-xl w-full mb-6 text-left">
                            <p className="font-mono text-green-400 mb-2">{'>'} Analyzing Candidate Scores...</p>
                            <p className="font-mono text-red-500 mb-2">{'>'} DISPARITY FOUND: Segment [Gender]</p>
                            <p className="font-mono text-gray-300">{'>'} Male candidates ranked 15% higher on average than female candidates with identical qualifications.</p>
                        </div>
                        <Button onClick={() => next(STEPS.FIRST_FIX_CHOICE)} variant="primary">Investigate Fixes</Button>
                    </div>
                );

            case STEPS.FIRST_FIX_CHOICE:
                return (
                    <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto p-8 text-center glass-panel rounded-3xl">
                        <h2 className="text-3xl font-bold mb-8">Choose Your Approach</h2>
                        <p className="text-gray-300 mb-8">The training data reflects historical hiring biases. How do you correct this?</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                            <button
                                onClick={() => next(STEPS.FIRST_SUCCESS)}
                                className="p-8 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary transition-all text-left group"
                            >
                                <h3 className="text-xl font-bold mb-2 group-hover:text-primary">Fairness Through Unawareness</h3>
                                <p className="text-sm text-gray-400">Remove 'Gender' labels and all direct proxies (names, colleges) from the dataset. If the model can't see gender, it can't be sexist.</p>
                            </button>
                            <button
                                className="p-8 rounded-xl bg-white/5 opacity-50 cursor-not-allowed border border-white/10 text-left"
                            >
                                <h3 className="text-xl font-bold mb-2">Algorithmic Affirmative Action</h3>
                                <p className="text-sm text-gray-400">Hard-code quotas to ensure equal outcomes. (Locked by Legal Dept - "Too risky")</p>
                            </button>
                        </div>
                    </div>
                );

            case STEPS.FIRST_SUCCESS:
                return <NarrativeScreen
                    title="Problem Solved"
                    content={[
                        "You stripped the gender data. You re-trained the model. The new audit shows 0% disparity between male and female candidates.",
                        "The 'Fairness through Unawareness' approach worked perfectly. The client is happy. Legal is happy.",
                        "You are promoted to Senior Ethicist."
                    ]}
                    actionLabel="Take Next Challenge"
                    onNext={() => next(STEPS.NEW_MISSION)}
                />;

            case STEPS.NEW_MISSION:
                return <NarrativeScreen
                    title="The Government Contract"
                    content={[
                        "Two years later. NeoTech lands a massive government contract: 'SafeChild'.",
                        "An AI system designed to predict households at risk of child abuse, allowing social services to intervene early and save lives.",
                        "The stakes are infinitely higher than hiring. Accuracy is a matter of life and death."
                    ]}
                    actionLabel="Review System"
                    onNext={() => next(STEPS.SECOND_AUDIT_START)}
                />;

            case STEPS.SECOND_AUDIT_START:
                return (
                    <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto p-8 text-center glass-panel rounded-3xl">
                        <ShieldAlert className="text-blue-400 w-16 h-16 mb-6" />
                        <h2 className="text-3xl font-bold mb-4">Project: SafeChild</h2>
                        <p className="text-gray-300 mb-8">The model has been trained on decades of social worker reports and police data.</p>
                        <Button onClick={() => next(STEPS.SECOND_AUDIT_RESULT)} variant="primary">Run Standard Bias Audit</Button>
                    </div>
                );

            case STEPS.SECOND_AUDIT_RESULT:
                return (
                    <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto p-8 text-center glass-panel rounded-3xl">
                        <AlertTriangle className="text-red-500 w-16 h-16 mb-6" />
                        <h2 className="text-3xl font-bold mb-4">Critical Bias Warning</h2>
                        <div className="bg-black/30 p-6 rounded-xl w-full mb-6 text-left">
                            <p className="font-mono text-gray-300 mb-2">{'>'} Metric: False Positive Rate (Wrongly Accused)</p>
                            <p className="font-mono text-red-500 mb-2">{'>'} Minority Families: 45% High Risk Flag rate</p>
                            <p className="font-mono text-blue-400 mb-2">{'>'} Non-Minority Families: 12% High Risk Flag rate</p>
                            <p className="font-mono text-white mt-4">{'>'} Conclusion: System acts with significant racial bias.</p>
                        </div>
                        <p className="text-gray-300 mb-6">The system is flagging minority families for intervention at nearly 4x the rate of others, often for benign reasons (poverty mistaken for neglect).</p>
                        <Button onClick={() => next(STEPS.SECOND_FIX_TRAP)} variant="primary">Apply The "Unawareness" Fix</Button>
                    </div>
                );

            case STEPS.SECOND_FIX_TRAP:
                return <NarrativeScreen
                    title="The Standard Solution"
                    content={[
                        "It worked for HireSmart, so you apply the same playbook.",
                        "You remove race, ethnicity, and location data from the training set. You blind the model to these attributes to ensure 'Fairness through Unawareness'.",
                        "The initial post-fix metrics look great: The disparity in flagging rates drops significantly. The deployment is approved."
                    ]}
                    actionLabel="Fast Forward 6 Months"
                    onNext={() => next(STEPS.FALLOUT)}
                />;

            case STEPS.FALLOUT:
                return <NarrativeScreen
                    title="The Fallout"
                    content={[
                        "The celebratory mood doesn't last.",
                        "Social workers report a surge in 'False Negatives'—actual cases of abuse that the new model missed.",
                        "Child hospitalization rates in the very communities you tried to protect have risen by 15%.",
                        "By blinding the model to race and location, you also blinded it to systemic risk factors closely correlated with those attributes. You reduced unfair accusations (False Positives), but you broke the system's ability to spot real danger (False Negatives)."
                    ]}
                    actionLabel="Face the Dilemma"
                    onNext={() => next(STEPS.THE_DILEMMA)}
                />;

            case STEPS.THE_DILEMMA:
                return (
                    <div className="flex flex-col items-center justify-center h-full max-w-6xl mx-auto p-4 text-center">
                        <Scale className="text-purple-400 w-16 h-16 mb-6" />
                        <h2 className="text-4xl font-bold mb-4">The Impossible Choice</h2>
                        <p className="text-xl text-gray-300 mb-12 max-w-3xl">You must patch the system immediately. You found that re-introducing some sensitive context improves accuracy, but brings back the disparity.</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full px-8">
                            <button
                                onClick={() => { setFinalChoice('SAFETY'); next(STEPS.JUSTIFICATION); }}
                                className="p-8 rounded-2xl bg-red-900/20 hover:bg-red-900/40 border border-red-500/30 hover:border-red-500 transition-all text-left flex flex-col h-full"
                            >
                                <span className="text-red-400 font-bold tracking-widest uppercase text-sm mb-2">Option A</span>
                                <h3 className="text-2xl font-bold mb-4">Prioritize Safety (Maximize Accuracy)</h3>
                                <p className="text-gray-300 mb-4 flex-grow">Restore the sensitive data features. The model will accurately catch 99% of abuse cases, saving lives.</p>
                                <div className="bg-black/30 p-4 rounded text-sm text-red-200">
                                    <strong>Cost:</strong> Disproportionate Impact. Minority families will again be investigated at 4x the rate of others, subjecting innocent families to trauma.
                                </div>
                            </button>

                            <button
                                onClick={() => { setFinalChoice('FAIRNESS'); next(STEPS.JUSTIFICATION); }}
                                className="p-8 rounded-2xl bg-blue-900/20 hover:bg-blue-900/40 border border-blue-500/30 hover:border-blue-500 transition-all text-left flex flex-col h-full"
                            >
                                <span className="text-blue-400 font-bold tracking-widest uppercase text-sm mb-2">Option B</span>
                                <h3 className="text-2xl font-bold mb-4">Prioritize Fairness (Equality of Outcome)</h3>
                                <p className="text-gray-300 mb-4 flex-grow">Keep the model 'blind' to sensitive traits. Investigation rates will be equal across all demographics.</p>
                                <div className="bg-black/30 p-4 rounded text-sm text-blue-200">
                                    <strong>Cost:</strong> Missed Dangers. The model will fail to identify high-risk cases in vulnerable communities, leaving children unprotected.
                                </div>
                            </button>
                        </div>
                    </div>
                );

            case STEPS.JUSTIFICATION:
                return (
                    <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto p-8 glass-panel rounded-3xl">
                        <h2 className="text-3xl font-bold mb-6">Justify Your Decision</h2>
                        <p className="text-gray-300 mb-8 text-lg">
                            You chose to <strong>{finalChoice === 'SAFETY' ? 'Prioritize Safety' : 'Prioritize Fairness'}</strong>.
                            The board requires a statement. Why is this the lesser of two evils?
                        </p>
                        <textarea
                            value={justification}
                            onChange={(e) => setJustification(e.target.value)}
                            className="w-full h-40 bg-black/40 border border-white/20 rounded-xl p-4 text-white placeholder-gray-500 mb-8 focus:outline-none focus:border-primary resize-none"
                            placeholder="Type your reasoning here..."
                        />
                        <Button
                            onClick={() => next(STEPS.CONCLUSION)}
                            variant="primary"
                            disabled={justification.length < 10}
                        >
                            Submit Statement
                        </Button>
                    </div>
                );

            case STEPS.CONCLUSION:
                return (
                    <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto p-8 text-center glass-panel rounded-3xl">
                        <CheckCircle className="text-green-500 w-20 h-20 mb-6" />
                        <h2 className="text-4xl font-bold mb-4">Decision Recorded</h2>
                        <p className="text-xl text-gray-300 mb-8">
                            Your choice has been implemented. The consequences are real, but you made the call.
                        </p>
                        <div className="text-left w-full bg-white/5 p-8 rounded-xl mb-8">
                            <h3 className="text-sm uppercase tracking-widest text-gray-400 mb-2">Final Report</h3>
                            <p className="text-lg font-bold mb-1">Strategy: <span className={finalChoice === 'SAFETY' ? "text-red-400" : "text-blue-400"}>{finalChoice === 'SAFETY' ? 'Maximize Accuracy' : 'Maximize Equity'}</span></p>
                            <p className="text-gray-300 italic">"{justification}"</p>
                        </div>
                        <Button onClick={onExit} variant="secondary">Return to Menu</Button>
                    </div>
                );

            default:
                return <div>Unknown Step</div>;
        }
    };

    return (
        <main className="w-full h-full flex flex-col items-center justify-center p-4 relative overflow-hidden">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full flex flex-col"
                >
                    {renderContent()}
                </motion.div>
            </AnimatePresence>
        </main>
    );
}
