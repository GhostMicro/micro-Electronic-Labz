export default function AboutPage() {
    return (
        <div className="container mx-auto px-6 py-12">
            <div className="max-w-4xl mx-auto text-center mb-24">
                <h1 className="text-4xl md:text-5xl font-bold font-outfit text-white dark:text-white light:text-black mb-8">
                    Master Electronics & Innovation
                </h1>
                <p className="text-xl text-zinc-400 dark:text-zinc-400 light:text-zinc-600 leading-relaxed">
                    Micro Electronic Labz is an educational platform combining online learning with hands-on workshops for students and youth.
                    We empower the next generation to understand circuits, write code, and build smart systems that solve real-world problems.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-24">
                <StatCard value="500+" label="Students Taught" />
                <StatCard value="50+" label="Projects Built" />
                <StatCard value="100%" label="Hands-on Learning" />
            </div>

            <div className="grid md:grid-cols-2 gap-12">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-6">Our Format</h2>
                    <div className="space-y-6 text-zinc-400 leading-relaxed">
                        <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                            <h3 className="text-white font-bold mb-2">📱 Online Learning</h3>
                            <p>Flexible, self-paced theory and tutorials accessible anytime from anywhere.</p>
                        </div>
                        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                            <h3 className="text-white font-bold mb-2">🛠️ Live Workshops</h3>
                            <p>Hands-on sessions where you build real projects with mentors. Available at our hub and expanding to more locations.</p>
                        </div>
                        <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                            <h3 className="text-white font-bold mb-2">📚 Theory + Practice</h3>
                            <p>80% practical, 20% theory. Every concept you learn, you build immediately.</p>
                        </div>
                    </div>
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white mb-6">Skills You'll Master</h2>
                    <ul className="grid grid-cols-2 gap-4">
                        <SkillItem text="Circuit Design" />
                        <SkillItem text="C++ & Python" />
                        <SkillItem text="PCB Soldering" />
                        <SkillItem text="Debugging" />
                        <SkillItem text="IoT Systems" />
                        <SkillItem text="Robotics" />
                        <SkillItem text="Autonomous Systems" />
                        <SkillItem text="Problem Solving" />
                    </ul>
                </div>
            </div>
        </div>
    );
}

function StatCard({ value, label }: { value: string, label: string }) {
    return (
        <div className="text-center p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800">
            <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-500 mb-2 font-outfit">
                {value}
            </div>
            <div className="text-sm text-zinc-500 uppercase tracking-wider font-medium">{label}</div>
        </div>
    );
}

function SkillItem({ text }: { text: string }) {
    return (
        <li className="flex items-center gap-2 text-zinc-300">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
            {text}
        </li>
    );
}
