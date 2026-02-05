import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden neon-grid-bg">
            {/* Animated Neon Background */}
            <div className="absolute inset-0 bg-black"></div>

            {/* Floating Neon Orbs - ความสว่างลดลง */}
            <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-neon-pink/20 blur-3xl animate-glow-pulse-pink"></div>
            <div className="absolute top-40 right-20 w-80 h-80 rounded-full bg-neon-cyan/20 blur-3xl animate-glow-pulse-cyan"></div>
            <div className="absolute bottom-20 left-1/3 w-72 h-72 rounded-full bg-neon-purple/20 blur-3xl animate-glow-pulse-purple"></div>
            <div className="absolute bottom-40 right-1/4 w-60 h-60 rounded-full bg-neon-green/20 blur-3xl animate-glow-pulse-green"></div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-neon-cyan/40 bg-neon-cyan/5 text-neon-cyan/80 text-sm font-medium tracking-wide">
                    🚀 Online + Workshops for Students & Youth
                </div>

                <h1 className="text-5xl md:text-7xl font-bold font-outfit tracking-tight text-white mb-6">
                    Master <span className="neon-text-cyan">Electronics</span> <br />
                    & <span className="neon-text-pink">Innovation</span>
                </h1>

                <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                    Online learning + hands-on workshops. From circuits to IoT, robotics, and autonomous systems.
                    Master the fundamentals and build real projects that matter.
                </p>

                <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                    <Link
                        href="/projects"
                        className="px-8 py-4 rounded-full neon-border-pink bg-neon-pink/10 text-neon-pink font-bold transition-all hover:scale-105 hover:bg-neon-pink/20 animate-glow-pulse-pink"
                    >
                        Explore Projects
                    </Link>
                    <Link
                        href="/basics"
                        className="px-8 py-4 rounded-full neon-border-cyan bg-neon-cyan/10 text-neon-cyan font-medium transition-all hover:scale-105 hover:bg-neon-cyan/20 animate-glow-pulse-cyan"
                    >
                        Learn Basics
                    </Link>
                </div>
            </div>
        </section>
    );
}
