'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/basics', label: 'Basics' },
        { href: '/projects', label: 'Projects' },
        { href: '/career', label: 'Career' },
        { href: '/about', label: 'About' },
        { href: '/tools', label: 'Tools' },
    ];

    return (
        <nav className="fixed w-full z-50 bg-black/80 backdrop-blur-md">
            <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold font-mono tracking-tighter">
                    <span className="neon-text-cyan">MICRO</span>
                    <span className="neon-text-pink">LABZ</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="hover:text-neon-cyan transition-colors hover:drop-shadow-[0_0_6px_rgba(0,196,204,0.8)]"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="flex gap-4 items-center">
                    <button className="hidden md:block neon-border-pink bg-neon-pink/10 text-neon-pink px-4 py-2 rounded-full text-sm font-bold transition-all hover:bg-neon-pink/20 hover:scale-105">
                        Join Now
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden flex flex-col gap-1.5 justify-center items-center w-8 h-8"
                        title="Menu"
                    >
                        <span className={`block w-6 h-0.5 bg-neon-cyan shadow-neon-cyan transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                        <span className={`block w-6 h-0.5 bg-neon-cyan shadow-neon-cyan transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`block w-6 h-0.5 bg-neon-cyan shadow-neon-cyan transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-black/95 border-t neon-border-cyan">
                    <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-white hover:text-neon-cyan transition-colors py-2 block hover:drop-shadow-[0_0_6px_rgba(0,196,204,0.8)]"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <button className="w-full neon-border-pink bg-neon-pink/10 text-neon-pink px-4 py-2 rounded-full text-sm font-bold transition-all mt-2 hover:bg-neon-pink/20">
                            Join Now
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
}
