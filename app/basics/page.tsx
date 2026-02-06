import Link from "next/link";

export default function BasicsPage() {
    return (
        <div className="min-h-screen bg-black pt-16">
            <div className="container mx-auto px-6 py-16">
                <header className="mb-20 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold font-outfit text-white mb-4">
                        Learn <span className="neon-text-cyan">Electronics</span> Fundamentals
                    </h1>
                    <p className="text-zinc-400 max-w-3xl mx-auto text-lg">
                        Master the building blocks of electronics. From circuits and components to microcontrollers and systems design. A structured learning path designed for everyone.
                    </p>
                </header>

                <div className="space-y-32">
                    {/* Section 1: The Circuit */}
                    <section className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-lg bg-neon-cyan/10 flex items-center justify-center neon-text-cyan neon-border-cyan border text-2xl">⚡</div>
                                <span className="neon-text-cyan font-bold text-sm">Module 1</span>
                            </div>
                            <h2 className="text-4xl font-bold text-white mb-4">Electric Circuits</h2>
                            <p className="text-zinc-400 mb-6 leading-relaxed text-lg">
                                All electronics work using circuits—closed loops where electricity flows. Think of it like water flowing through pipes. Understanding circuits is the foundation of everything else.
                            </p>
                            <Link href="/lab" className="inline-flex items-center gap-2 neon-text-cyan hover:neon-text-pink font-bold mb-8 group">
                                <span>Open Interactive Circuit Lab</span>
                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </Link>
                            <div className="bg-black/50 neon-border-cyan border rounded-2xl p-6">
                                <h3 className="text-white font-bold mb-4">Key Concepts:</h3>
                                <ul className="space-y-4">
                                    <Concept title="Voltage (V)" desc="The pressure pushing electricity through a circuit. Higher voltage = more power." />
                                    <Concept title="Current (I)" desc="The flow of electrons. Measured in Amperes (A). Like water flow rate." />
                                    <Concept title="Resistance (R)" desc="Opposition to current flow. Measured in Ohms (Ω). Like friction in pipes." />
                                    <Concept title="Ohm's Law" desc="V = I × R. The fundamental relationship between voltage, current, and resistance." />
                                    <Concept title="Power (P)" desc="Energy consumed per second. P = V × I. Measured in Watts (W)." />
                                </ul>
                            </div>
                        </div>
                        <div className="bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 rounded-2xl p-8 border neon-border-cyan">
                            <div className="aspect-video bg-black rounded-xl flex items-center justify-center neon-border-cyan border">
                                <div className="text-center text-zinc-600">
                                    <div className="text-4xl mb-2">⚡</div>
                                    <div className="font-mono text-sm">Interactive Circuit Diagram</div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 2: Components */}
                    <section className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="bg-gradient-to-br from-neon-purple/20 to-neon-pink/20 rounded-2xl p-8 border neon-border-purple">
                            <div className="aspect-video bg-black rounded-xl flex items-center justify-center neon-border-purple border">
                                <div className="text-center text-zinc-600">
                                    <div className="text-4xl mb-2">🔌</div>
                                    <div className="font-mono text-sm">Electronic Components</div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="inline-flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-lg bg-neon-purple/10 flex items-center justify-center neon-text-purple neon-border-purple border text-2xl">🔌</div>
                                <span className="neon-text-purple font-bold text-sm">Module 2</span>
                            </div>
                            <h2 className="text-4xl font-bold text-white mb-4">Electronic Components</h2>
                            <p className="text-zinc-400 mb-6 leading-relaxed text-lg">
                                Electronics is made of components that control, transform, and protect electricity. Each component has a specific job to do in a circuit.
                            </p>
                            <div className="bg-black/50 neon-border-purple border rounded-2xl p-6">
                                <h3 className="text-white font-bold mb-4">Common Components:</h3>
                                <ul className="space-y-4">
                                    <Concept title="Resistor" desc="Limits current flow. Prevents components from burning out." />
                                    <Concept title="Capacitor" desc="Stores electrical energy. Smooths voltage and filters signals." />
                                    <Concept title="Inductor" desc="Stores energy in a magnetic field. Used in power supplies." />
                                    <Concept title="Diode" desc="Allows current in one direction only. Converts AC to DC." />
                                    <Concept title="Transistor" desc="Amplifies or switches electrical signals. The building block of all digital circuits." />
                                    <Concept title="LED" desc="Light Emitting Diode. Converts electrical current to light." />
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* Section 3: Microcontrollers */}
                    <section className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-lg bg-neon-pink/10 flex items-center justify-center neon-text-pink neon-border-pink border text-2xl">🤖</div>
                                <span className="neon-text-pink font-bold text-sm">Module 3</span>
                            </div>
                            <h2 className="text-4xl font-bold text-white mb-4">Microcontrollers & Programming</h2>
                            <p className="text-zinc-400 mb-6 leading-relaxed text-lg">
                                Microcontrollers are tiny computers that run your electronics. They read sensors, make decisions, and control devices. You'll learn to program them using C/C++ and Arduino.
                            </p>
                            <div className="bg-black/50 neon-border-pink border rounded-2xl p-6">
                                <h3 className="text-white font-bold mb-4">Key Topics:</h3>
                                <ul className="space-y-4">
                                    <Concept title="Arduino Basics" desc="Open-source platform. Easy to learn. Widely used in projects." />
                                    <Concept title="Programming Logic" desc="If-else, loops, conditions. Making decisions in code." />
                                    <Concept title="Digital I/O" desc="Reading buttons, turning on LEDs. Simple input/output." />
                                    <Concept title="Analog Sensors" desc="Reading analog values. Temperature, light, distance sensors." />
                                    <Concept title="Libraries" desc="Pre-written code for common tasks. Save time, avoid bugs." />
                                </ul>
                            </div>
                        </div>
                        <div className="bg-gradient-to-br from-neon-pink/20 to-neon-green/20 rounded-2xl p-8 border neon-border-pink">
                            <div className="aspect-video bg-black rounded-xl flex items-center justify-center neon-border-pink border">
                                <div className="text-center text-zinc-600">
                                    <div className="text-4xl mb-2">💻</div>
                                    <div className="font-mono text-sm">Code Editor & Simulator</div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 4: Systems Design */}
                    <section className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="bg-gradient-to-br from-neon-green/20 to-neon-cyan/20 rounded-2xl p-8 border neon-border-green">
                            <div className="aspect-video bg-black rounded-xl flex items-center justify-center neon-border-green border">
                                <div className="text-center text-zinc-600">
                                    <div className="text-4xl mb-2">🌐</div>
                                    <div className="font-mono text-sm">IoT Systems & Networks</div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="inline-flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-lg bg-neon-green/10 flex items-center justify-center neon-text-green neon-border-green border text-2xl">🌐</div>
                                <span className="neon-text-green font-bold text-sm">Module 4</span>
                            </div>
                            <h2 className="text-4xl font-bold text-white mb-4">IoT & Connected Systems</h2>
                            <p className="text-zinc-400 mb-6 leading-relaxed text-lg">
                                Take your projects to the next level. Connect devices to the internet, cloud platforms, and mobile apps. Build smart systems that work together.
                            </p>
                            <div className="bg-black/50 neon-border-green border rounded-2xl p-6">
                                <h3 className="text-white font-bold mb-4">Advanced Topics:</h3>
                                <ul className="space-y-4">
                                    <Concept title="WiFi & Bluetooth" desc="Wireless communication. ESP8266, ESP32 boards." />
                                    <Concept title="MQTT Protocol" desc="Lightweight messaging. Publish-subscribe communication." />
                                    <Concept title="Cloud Integration" desc="Connect to Firebase, AWS, Azure. Store and analyze data." />
                                    <Concept title="Mobile Apps" desc="Control your devices from your phone or computer." />
                                    <Concept title="Data Visualization" desc="See your sensor data in real-time on dashboards." />
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="bg-gradient-to-r from-neon-cyan/10 to-neon-pink/10 border neon-border-cyan rounded-2xl p-12 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Learning?</h2>
                        <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
                            These fundamentals will prepare you for advanced projects and real-world applications. Start with Module 1 or choose a topic that interests you.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/projects" className="px-8 py-3 rounded-full neon-border-pink bg-neon-pink/10 text-neon-pink font-bold transition-all hover:scale-105 hover:bg-neon-pink/20">
                                Explore Projects
                            </Link>
                            <Link href="/lab" className="px-8 py-3 rounded-full neon-border-cyan bg-neon-cyan/10 text-neon-cyan font-bold transition-all hover:scale-105 hover:bg-neon-cyan/20">
                                Open Lab
                            </Link>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

function Concept({ title, desc }: { title: string, desc: string }) {
    return (
        <li className="flex gap-3">
            <div className="w-2 h-2 rounded-full neon-text-cyan mt-2.5 shrink-0 bg-neon-cyan"></div>
            <div>
                <span className="text-white font-medium">{title}:</span> <span className="text-zinc-400">{desc}</span>
            </div>
        </li>
    );
}
