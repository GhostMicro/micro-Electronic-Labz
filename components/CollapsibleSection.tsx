'use client';

import { useState } from 'react';

interface CollapsibleSectionProps {
    title: string;
    icon: string;
    children: React.ReactNode;
}

export default function CollapsibleSection({ title, icon, children }: CollapsibleSectionProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="rounded-2xl bg-zinc-900 dark:bg-zinc-800 light:bg-white border border-zinc-800 dark:border-zinc-800 light:border-gray-200 overflow-hidden hover:border-cyan-500/50 transition-all">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-zinc-800 dark:hover:bg-zinc-800 light:hover:bg-gray-50 transition-colors"
            >
                <div className="flex items-center gap-4">
                    <span className="text-2xl">{icon}</span>
                    <h3 className="text-lg font-bold text-white dark:text-white light:text-black text-left">
                        {title}
                    </h3>
                </div>
                <svg
                    className={`w-6 h-6 text-cyan-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </button>

            {isOpen && (
                <div className="px-6 py-4 border-t border-zinc-800 dark:border-zinc-800 light:border-gray-200 bg-zinc-950 dark:bg-zinc-950 light:bg-gray-50 text-zinc-400 dark:text-zinc-400 light:text-zinc-600 space-y-4">
                    {children}
                </div>
            )}
        </div>
    );
}
