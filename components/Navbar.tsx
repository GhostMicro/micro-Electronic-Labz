'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/basics', label: 'Learn' },
        { href: '/projects', label: 'Projects' },
        { href: '/tools', label: 'Tools' },
        { href: '/career', label: 'Career' },
        { href: '/about', label: 'About' },
    ];

    return (
        <nav className="fixed w-full z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800/50">
            <div className="container mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-sm sm:text-lg font-bold font-mono tracking-tighter hover:drop-shadow-[0_0_8px_rgba(0,196,204,0.6)] transition-all">
                    <span className="neon-text-cyan">MICRO</span>
                    <span className="neon-text-pink">LABZ</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-6 lg:gap-8 text-xs md:text-sm font-medium text-zinc-400">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="hover:text-neon-cyan transition-colors hover:drop-shadow-[0_0_6px_rgba(0,196,204,0.8)] relative group"
                        >
                            {link.label}
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 neon-text-cyan group-hover:w-full transition-all duration-300"></span>
                        </Link>
                    ))}
                </div>

                <div className="flex gap-2 sm:gap-3 items-center">
                    {/* CTA Button */}
                    <button className="hidden md:block neon-border-pink bg-neon-pink/10 hover:bg-neon-pink/20 text-neon-pink px-4 md:px-5 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-bold transition-all hover:scale-105 border">
                        Join Now
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden flex flex-col gap-1.5 justify-center items-center w-8 h-8"
                        title="Menu"
                    >
                        <span className={`block w-6 h-0.5 bg-neon-cyan transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                        <span className={`block w-6 h-0.5 bg-neon-cyan transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`block w-6 h-0.5 bg-neon-cyan transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-black/95 border-t border-zinc-800/50 backdrop-blur-md animate-in fade-in slide-in-from-top">
                    <div className="container mx-auto px-4 sm:px-6 py-3 flex flex-col gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-white hover:text-neon-cyan transition-colors py-2.5 sm:py-3 block hover:drop-shadow-[0_0_6px_rgba(0,196,204,0.8)] px-3 rounded text-sm"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <button className="w-full neon-border-pink bg-neon-pink/10 text-neon-pink px-4 py-2.5 sm:py-3 rounded-full text-sm font-bold transition-all mt-1 sm:mt-2 hover:bg-neon-pink/20 border">
                            Join Now
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
}
