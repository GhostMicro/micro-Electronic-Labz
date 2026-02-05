export default function Footer() {
    return (
        <footer className="bg-black border-t py-8">
            <div className="container mx-auto px-8 pt-4">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-lg font-bold mb-4">
                            <span className="neon-text-cyan">Micro</span>{' '}
                            <span className="neon-text-pink">Electronic</span>{' '}
                            <span className="neon-text-purple">Camp</span>
                        </h3>
                        <p className="text-zinc-500 text-sm">
                            Igniting passion for electronics and engineering through hands-on innovation.
                        </p>
                    </div>
                    <div>
                        <h4 className="neon-text-green font-medium mb-4">Learn</h4>
                        <ul className="space-y-2 text-sm text-zinc-500">
                            <li><a href="/basics" className="hover:text-neon-cyan transition-colors hover:drop-shadow-[0_0_6px_rgba(0,196,204,0.8)]">Circuits</a></li>
                            <li><a href="/basics" className="hover:text-neon-cyan transition-colors hover:drop-shadow-[0_0_6px_rgba(0,196,204,0.8)]">Microcontrollers</a></li>
                            <li><a href="/projects" className="hover:text-neon-cyan transition-colors hover:drop-shadow-[0_0_6px_rgba(0,196,204,0.8)]">Projects</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="neon-text-purple font-medium mb-4">Camp</h4>
                        <ul className="space-y-2 text-sm text-zinc-500">
                            <li><a href="/about" className="hover:text-neon-pink transition-colors hover:drop-shadow-[0_0_6px_rgba(204,0,88,0.8)]">About Us</a></li>
                            <li><a href="/career" className="hover:text-neon-pink transition-colors hover:drop-shadow-[0_0_6px_rgba(204,0,88,0.8)]">Career Path</a></li>
                            <li><a href="#" className="hover:text-neon-pink transition-colors hover:drop-shadow-[0_0_6px_rgba(204,0,88,0.8)]">Register</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="neon-text-cyan font-medium mb-4">Connect</h4>
                        <div className="flex gap-4">
                            <div className="w-8 h-8 rounded-full neon-border-pink bg-neon-pink/10 animate-glow-pulse-pink"></div>
                            <div className="w-8 h-8 rounded-full neon-border-cyan bg-neon-cyan/10 animate-glow-pulse-cyan"></div>
                            <div className="w-8 h-8 rounded-full neon-border-purple bg-neon-purple/10 animate-glow-pulse-purple"></div>
                        </div>
                    </div>
                </div>
                <div className="text-center text-xs text-zinc-600 pt-8 border-t border-neon-cyan/20">
                    <span className="neon-text-cyan">© {new Date().getFullYear()} Micro Electronic Camp. All rights reserved.</span>
                </div>
            </div>
        </footer>
    );
}
