export default function Footer() {
    return (
        <footer className="bg-black border-t neon-border-cyan/30">
            <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8 mb-8 sm:mb-12">
                    {/* Brand Section */}
                    <div className="sm:col-span-2 md:col-span-1">
                        <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4">
                            <span className="neon-text-cyan">MICRO</span>
                            <span className="neon-text-pink">LABZ</span>
                        </h3>
                        <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
                            Empowering the next generation with hands-on electronics education. Building the innovators of tomorrow.
                        </p>
                    </div>

                    {/* Learning */}
                    <div>
                        <h4 className="neon-text-cyan font-bold mb-3 sm:mb-4 text-xs sm:text-sm uppercase tracking-wider">Learning</h4>
                        <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                            <li><a href="/basics" className="text-zinc-500 hover:neon-text-cyan transition-colors">Fundamentals</a></li>
                            <li><a href="/basics" className="text-zinc-500 hover:neon-text-cyan transition-colors">Circuits & Components</a></li>
                            <li><a href="/basics" className="text-zinc-500 hover:neon-text-cyan transition-colors">Microcontrollers</a></li>
                            <li><a href="/basics" className="text-zinc-500 hover:neon-text-cyan transition-colors">IoT & Systems</a></li>
                        </ul>
                    </div>

                    {/* Projects */}
                    <div>
                        <h4 className="neon-text-purple font-bold mb-3 sm:mb-4 text-xs sm:text-sm uppercase tracking-wider">Projects</h4>
                        <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                            <li><a href="/projects" className="text-zinc-500 hover:neon-text-purple transition-colors">Beginner Projects</a></li>
                            <li><a href="/projects" className="text-zinc-500 hover:neon-text-purple transition-colors">Intermediate Projects</a></li>
                            <li><a href="/projects" className="text-zinc-500 hover:neon-text-purple transition-colors">Advanced Projects</a></li>
                            <li><a href="/projects" className="text-zinc-500 hover:neon-text-purple transition-colors">Challenge Projects</a></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="neon-text-pink font-bold mb-3 sm:mb-4 text-xs sm:text-sm uppercase tracking-wider">Company</h4>
                        <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                            <li><a href="/about" className="text-zinc-500 hover:neon-text-pink transition-colors">About Us</a></li>
                            <li><a href="/career" className="text-zinc-500 hover:neon-text-pink transition-colors">Career Path</a></li>
                            <li><a href="#" className="text-zinc-500 hover:neon-text-pink transition-colors">Blog</a></li>
                            <li><a href="#" className="text-zinc-500 hover:nemo-text-pink transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 className="neon-text-green font-bold mb-3 sm:mb-4 text-xs sm:text-sm uppercase tracking-wider">Connect</h4>
                        <div className="flex gap-2 sm:gap-3 mb-4 sm:mb-6">
                            <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full neon-border-cyan bg-neon-cyan/10 flex items-center justify-center hover:bg-neon-cyan/20 transition-colors text-neon-cyan text-xs sm:text-sm">
                                f
                            </a>
                            <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full neon-border-pink bg-neon-pink/10 flex items-center justify-center hover:bg-neon-pink/20 transition-colors text-neon-pink text-xs sm:text-sm">
                                𝕏
                            </a>
                            <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full neon-border-purple bg-neon-purple/10 flex items-center justify-center hover:bg-neon-purple/20 transition-colors text-neon-purple text-xs sm:text-sm">
                                in
                            </a>
                            <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full neon-border-green bg-neon-green/10 flex items-center justify-center hover:bg-neon-green/20 transition-colors text-neon-green text-xs sm:text-sm">
                                ▶
                            </a>
                        </div>
                        <p className="text-zinc-600 text-xs">Follow us on social media</p>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-zinc-800/50 py-6 sm:py-8 mb-6 sm:mb-8"></div>

                {/* Bottom Section */}
                <div className="flex flex-col gap-4 sm:gap-0 sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8">
                    <p className="text-zinc-500 text-xs sm:text-sm text-center sm:text-left">
                        <span className="neon-text-cyan">© {new Date().getFullYear()} Micro Electronic Camp.</span> All rights reserved. Made with ❤️ for electronics enthusiasts.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 text-xs sm:text-sm">
                        <a href="#" className="text-zinc-500 hover:neon-text-cyan transition-colors">Privacy Policy</a>
                        <a href="#" className="text-zinc-500 hover:neon-text-cyan transition-colors">Terms of Service</a>
                        <a href="#" className="text-zinc-500 hover:neon-text-cyan transition-colors">Sitemap</a>
                    </div>
                </div>

                {/* Newsletter Signup */}
                <div className="mt-6 sm:mt-8 md:mt-12 p-4 sm:p-6 bg-gradient-to-r from-neon-cyan/10 to-neon-pink/10 rounded-lg sm:rounded-xl border neon-border-cyan/50">
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
                        <div className="flex-1">
                            <h3 className="text-white font-bold mb-0.5 sm:mb-1 text-sm sm:text-base">Stay Updated</h3>
                            <p className="text-zinc-400 text-xs sm:text-sm">Subscribe to get the latest projects and tutorials</p>
                        </div>
                        <form className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                className="flex-1 px-3 sm:px-4 py-2 rounded-lg bg-black border neon-border-cyan/30 text-white text-xs sm:text-sm focus:outline-none focus:border-neon-cyan"
                            />
                            <button 
                                type="submit"
                                className="px-4 sm:px-6 py-2 rounded-lg neon-border-cyan bg-neon-cyan/10 text-neon-cyan font-bold hover:bg-neon-cyan/20 transition-colors border text-xs sm:text-sm"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </footer>
    );
}
