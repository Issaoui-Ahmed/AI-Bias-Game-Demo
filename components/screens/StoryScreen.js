'use client';

import { motion } from 'framer-motion';
import Button from '../Button';

export default function StoryScreen({ onNext }) {
    const storyText = `In efforts to detect and remediate anti-social behaviour, the government develops a system to predict anti-social behaviour before they occur. Potential threats are identified through analysis of individuals’ digital footprint: combing social media posts and messages, text messages, emails, and search histories.

Upon deployment, the public recognizes that the system targets certain minority groups at a higher rate than the “normal” group. This results in an increase in state intervention on minority groups, increased arrests for one. Attempts to fix the systemic discrimination resulting from the system have so far failed; some attempts resulted in a decrease in accuracy of the system (meaning false positives and false negatives rose), other attempts did not resolve the discrimination of minority groups.

As a result of public outcry, the government has agreed to re-vamp the system. The government has asked you to design a system that aligns with the value profiles of the general public, satisfying all stakeholders.

Re-design the system to be both effective at identifying anti-social behaviours in the right individuals, avoiding false positive when analyzing neutral individuals, and align the value profile of the system with all stakeholder interests.`;

    return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center relative z-10 glass-panel rounded-3xl m-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="max-w-4xl"
            >
                <h1 className="text-5xl font-bold mb-8 gradient-text uppercase tracking-tighter">System Reboot: Initiative Alpha</h1>

                <div className="text-lg md:text-xl leading-relaxed text-gray-300 mb-8 max-h-[50vh] overflow-y-auto pr-4 text-justify scrollbar-thin">
                    {storyText.split('\n\n').map((para, i) => (
                        <p key={i} className="mb-6 last:mb-0">{para}</p>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                >
                    <Button onClick={onNext} variant="primary">Accept Mission</Button>
                </motion.div>
            </motion.div>
        </div>
    );
}
