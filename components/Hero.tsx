import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden neon-grid-bg pt-16">
            {/* Animated Neon Background */}
            <div className="absolute inset-0 bg-black"></div>

            {/* Floating Neon Orbs - Interactive Background */}
            <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-neon-pink/15 blur-3xl animate-glow-pulse-pink"></div>
            <div className="absolute top-40 right-20 w-96 h-96 rounded-full bg-neon-cyan/15 blur-3xl animate-glow-pulse-cyan"></div>
            <div className="absolute bottom-10 left-1/4 w-80 h-80 rounded-full bg-neon-purple/15 blur-3xl animate-glow-pulse-purple"></div>
            <div className="absolute bottom-32 right-1/3 w-64 h-64 rounded-full bg-neon-green/15 blur-3xl animate-glow-pulse-green"></div>

            <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
                {/* Badge */}
                <div className="inline-flex flex-col sm:flex-row items-center gap-2 mb-4 sm:mb-6 px-3 sm:px-4 py-2 rounded-full border border-neon-cyan/40 bg-neon-cyan/5 hover:bg-neon-cyan/10 transition-all">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan"></span>
                    </span>
                    <span className="text-neon-cyan text-xs sm:text-sm font-medium">Now enrolling for Summer 2026</span>
                </div>

                {/* Main Heading */}
                <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold font-outfit tracking-tight text-white mb-4 sm:mb-6 leading-tight">
                    Learn <span className="neon-text-cyan">Electronics</span>
                    <br />
                    Build the <span className="neon-text-pink">Future</span>
                </h1>

                {/* Subheading */}
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-zinc-300 max-w-3xl mx-auto mb-3 sm:mb-4 leading-relaxed font-light px-4">
                    Master circuits, IoT, robotics, and autonomous systems through hands-on learning.
                </p>

                <p className="text-sm sm:text-base md:text-lg text-zinc-400 max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed px-4">
                    Our curriculum combines theory with 80% practical projects. You'll build real devices, solve real problems, and gain skills employers are looking for.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 w-full sm:w-auto px-4 sm:px-0">
                    <Link
                        href="/projects"
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full neon-border-pink bg-neon-pink/10 text-neon-pink font-bold transition-all hover:scale-105 hover:bg-neon-pink/20 animate-glow-pulse-pink text-sm sm:text-base md:text-lg"
                    >
                        Explore Projects
                    </Link>
                    <Link
                        href="/basics"
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full neon-border-cyan bg-neon-cyan/10 text-neon-cyan font-bold transition-all hover:scale-105 hover:bg-neon-cyan/20 text-sm sm:text-base md:text-lg"
                    >
                        Learn Basics
                    </Link>
                </div>

                {/* Scroll Indicator */}
                <div className="flex justify-center items-center gap-2 text-zinc-500 text-sm mt-8">
                    <span>Scroll to explore</span>
                    <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </div>
        </section>
    );
}
