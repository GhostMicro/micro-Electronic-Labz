import Link from "next/link";

export default function BasicsPage() {
    return (
        <div className="container mx-auto px-6 py-12">
            <header className="mb-16 text-center">
                <h1 className="text-4xl md:text-5xl font-bold font-outfit text-white dark:text-white light:text-black mb-4">Learning Path</h1>
                <p className="text-zinc-400 dark:text-zinc-400 light:text-zinc-600 max-w-2xl mx-auto">From basic circuits to advanced systems. Our curriculum blends theory and hands-on practice to build real skills.</p>
            </header>

            <div className="space-y-24">
                {/* Section 1: The Circuit */}
                <section className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-6 text-2xl">⚡</div>
                        <h2 className="text-3xl font-bold text-white dark:text-white light:text-black mb-4">Circuits</h2>
                        <p className="text-zinc-400 dark:text-zinc-400 light:text-zinc-600 mb-6 leading-relaxed">
                            All electronics work using circuits—closed loops where electricity flows.
                            Think of it like water flowing through pipes.
                        </p>
                        <Link href="/lab" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium mb-6 group">
                            Open Circuit Lab
                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </Link>
                        <ul className="space-y-3">
                            <Concept title="Voltage (V)" desc="The pressure pushing electricity" />
                            <Concept title="Current (I)" desc="The rate of electrical flow" />
                            <Concept title="Resistance (R)" desc="What slows the flow" />
                        </ul>
                    </div>
                    <div className="bg-zinc-900 dark:bg-zinc-900 light:bg-gray-200 rounded-2xl p-8 border border-zinc-800 dark:border-zinc-800 light:border-gray-300">
                        <div className="aspect-square bg-black dark:bg-black light:bg-gray-300 rounded-xl flex items-center justify-center border border-zinc-800 dark:border-zinc-800 light:border-gray-400 text-zinc-600 dark:text-zinc-600 light:text-gray-500 font-mono text-sm">
                            [Circuit Diagram]
                        </div>
                    </div>
                </section>

                {/* Section 2: Programming Fundamentals */}
                <section className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="bg-zinc-900 dark:bg-zinc-900 light:bg-gray-200 rounded-2xl p-8 border border-zinc-800 dark:border-zinc-800 light:border-gray-300">
                        <div className="aspect-square bg-black dark:bg-black light:bg-gray-300 rounded-xl flex items-center justify-center border border-zinc-800 dark:border-zinc-800 light:border-gray-400 text-zinc-600 dark:text-zinc-600 light:text-gray-500 font-mono text-sm">
                            [Code Example]
                        </div>
                    </div>
                    <div>
                        <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6 text-2xl">💻</div>
                        <h2 className="text-3xl font-bold text-white dark:text-white light:text-black mb-4">Programming Fundamentals</h2>
                        <p className="text-zinc-400 dark:text-zinc-400 light:text-zinc-600 mb-6 leading-relaxed">
                            C++ and Python are the languages of embedded systems. Control hardware with code and solve problems programmatically.
                        </p>
                        <ul className="space-y-3">
                            <Concept title="Logic" desc="If-else, loops, conditions" />
                            <Concept title="Functions" desc="Reusable blocks of code" />
                            <Concept title="Libraries" desc="Pre-built code for common tasks" />
                        </ul>
                    </div>
                </section>

                {/* Section 3: Digital Electronics */}
                <section className="grid md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
                    <div className="bg-zinc-900 dark:bg-zinc-900 light:bg-gray-200 rounded-2xl p-8 border border-zinc-800 dark:border-zinc-800 light:border-gray-300">
                        <div className="aspect-square bg-black dark:bg-black light:bg-gray-300 rounded-xl flex items-center justify-center border border-zinc-800 dark:border-zinc-800 light:border-gray-400 text-zinc-600 dark:text-zinc-600 light:text-gray-500 font-mono text-sm">
                            [Digital Circuit Diagram]
                        </div>
                    </div>
                    <div>
                        <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400 mb-6 text-2xl">🔢</div>
                        <h2 className="text-3xl font-bold text-white dark:text-white light:text-black mb-4">Digital Electronics</h2>
                        <p className="text-zinc-400 dark:text-zinc-400 light:text-zinc-600 mb-6 leading-relaxed">
                            Learn how computers think in 0s and 1s. Logic gates and circuits that form the foundation of all digital devices.
                        </p>
                        <ul className="space-y-3">
                            <Concept title="Logic Gates" desc="AND, OR, NOT operations" />
                            <Concept title="Boolean Algebra" desc="Digital logic rules" />
                            <Concept title="Flip-Flops" desc="Digital memory elements" />
                        </ul>
                    </div>
                </section>

                {/* Section 4: IoT & Connectivity */}
                <section className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400 mb-6 text-2xl">🌐</div>
                        <h2 className="text-3xl font-bold text-white dark:text-white light:text-black mb-4">IoT & Connectivity</h2>
                        <p className="text-zinc-400 dark:text-zinc-400 light:text-zinc-600 mb-6 leading-relaxed">
                            Connect devices to the internet and cloud platforms. Build smart systems that communicate and respond to the real world.
                        </p>
                        <ul className="space-y-3">
                            <Concept title="WiFi & Bluetooth" desc="Wireless communication protocols" />
                            <Concept title="Cloud Services" desc="Send data to servers and apps" />
                            <Concept title="Sensors & Actuators" desc="Sense and control your environment" />
                        </ul>
                    </div>
                    <div className="bg-zinc-900 dark:bg-zinc-900 light:bg-gray-200 rounded-2xl p-8 border border-zinc-800 dark:border-zinc-800 light:border-gray-300">
                        <div className="aspect-square bg-black dark:bg-black light:bg-gray-300 rounded-xl flex items-center justify-center border border-zinc-800 dark:border-zinc-800 light:border-gray-400 text-zinc-600 dark:text-zinc-600 light:text-gray-500 font-mono text-sm">
                            [IoT System Architecture]
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

function Concept({ title, desc }: { title: string, desc: string }) {
    return (
        <li className="flex gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2.5 shrink-0"></div>
            <div>
                <span className="text-white dark:text-white light:text-black font-medium">{title}:</span> <span className="text-zinc-400 dark:text-zinc-400 light:text-zinc-600">{desc}</span>
            </div>
        </li>
    );
}
