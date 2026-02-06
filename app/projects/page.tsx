export default function ProjectsPage() {
    const projects = [
        {
            title: "Blinking LED Game",
            category: "Beginner",
            difficulty: "⭐",
            desc: "Master the basics with the 'Hello World' of electronics. Control LEDs and build a fun reaction time game.",
            skills: ["Circuit Design", "Arduino", "LED Control"],
            duration: "2-3 hours",
            image: "bg-gradient-to-br from-green-900 to-emerald-900"
        },
        {
            title: "Traffic Light System",
            category: "Beginner",
            difficulty: "⭐⭐",
            desc: "Build a realistic traffic light controller. Learn about timers, state machines, and real-world applications.",
            skills: ["Sequencing", "Timing", "Arduino"],
            duration: "4-5 hours",
            image: "bg-gradient-to-br from-yellow-900 to-orange-900"
        },
        {
            title: "Smart Temperature Monitor",
            category: "Intermediate",
            difficulty: "⭐⭐⭐",
            desc: "Build a device that measures temperature and humidity. Display data on an LCD screen and log it to a computer.",
            skills: ["Sensors", "Data Logging", "LCD Display", "Arduino"],
            duration: "6-7 hours",
            image: "bg-gradient-to-br from-blue-900 to-cyan-900"
        },
        {
            title: "Line Follower Robot",
            category: "Intermediate",
            difficulty: "⭐⭐⭐",
            desc: "Build a robot that automatically follows a black line. Learn about sensors, motors, and feedback control.",
            skills: ["Robotics", "Sensors", "Motor Control", "Logic"],
            duration: "8-10 hours",
            image: "bg-gradient-to-br from-red-900 to-orange-900"
        },
        {
            title: "Smart Home Control Hub",
            category: "Advanced",
            difficulty: "⭐⭐⭐⭐",
            desc: "Control lights, fans, and appliances from a web app. Learn WiFi communication, relay circuits, and cloud integration.",
            skills: ["WiFi/IoT", "Relays", "Web Development", "Cloud APIs"],
            duration: "12-15 hours",
            image: "bg-gradient-to-br from-purple-900 to-indigo-900"
        },
        {
            title: "Autonomous Navigation Bot",
            category: "Advanced",
            difficulty: "⭐⭐⭐⭐⭐",
            desc: "Build a robot that maps its environment and navigates itself. Use ultrasonic sensors, advanced algorithms, and real-time decision making.",
            skills: ["Robotics", "Algorithms", "Sensor Fusion", "Advanced Control"],
            duration: "20+ hours",
            image: "bg-gradient-to-br from-pink-900 to-rose-900"
        },
        {
            title: "IoT Weather Station",
            category: "Intermediate",
            difficulty: "⭐⭐⭐",
            desc: "Build a weather station that sends real-time data to a cloud dashboard. Monitor temperature, humidity, pressure, and more.",
            skills: ["Sensors", "WiFi", "Cloud Database", "Data Visualization"],
            duration: "10-12 hours",
            image: "bg-gradient-to-br from-teal-900 to-cyan-900"
        },
        {
            title: "Music LED Visualizer",
            category: "Intermediate",
            difficulty: "⭐⭐⭐",
            desc: "Create an RGB LED light show that responds to music. Learn about audio processing and synchronized effects.",
            skills: ["Audio Processing", "LED Control", "Arduino", "Signal Processing"],
            duration: "7-9 hours",
            image: "bg-gradient-to-br from-fuchsia-900 to-purple-900"
        },
        {
            title: "RFID Access System",
            category: "Advanced",
            difficulty: "⭐⭐⭐⭐",
            desc: "Build a secure access control system using RFID cards. Learn about security, databases, and real-world applications.",
            skills: ["RFID", "Database", "Security", "Arduino"],
            duration: "10-12 hours",
            image: "bg-gradient-to-br from-amber-900 to-orange-900"
        }
    ];

    return (
        <div className="min-h-screen bg-black pt-16">
            <div className="container mx-auto px-6 py-16">
                <header className="mb-20 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold font-outfit text-white mb-4">
                        Project <span className="neon-text-pink">Gallery</span>
                    </h1>
                    <p className="text-zinc-400 max-w-3xl mx-auto text-lg">
                        Real projects you'll build. From simple circuits to advanced robotics and IoT systems. Each project teaches valuable skills and produces a working device.
                    </p>
                </header>

                {/* Filter/Legend */}
                <div className="mb-12 flex flex-wrap gap-4 justify-center">
                    <div className="px-4 py-2 rounded-full bg-black/50 border neon-border-cyan text-neon-cyan text-sm font-medium">
                        ⭐ Beginner (1-2 stars)
                    </div>
                    <div className="px-4 py-2 rounded-full bg-black/50 border neon-border-purple text-neon-purple text-sm font-medium">
                        ⭐⭐⭐ Intermediate (3 stars)
                    </div>
                    <div className="px-4 py-2 rounded-full bg-black/50 border neon-border-pink text-neon-pink text-sm font-medium">
                        ⭐⭐⭐⭐+ Advanced (4+ stars)
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <div key={index} className="group rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden hover:border-neon-cyan/50 transition-all hover:translate-y-[-4px]">
                            {/* Project Image */}
                            <div className={`h-40 ${project.image} relative`}>
                                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60"></div>
                                <div className="absolute top-4 left-4 flex gap-2">
                                    <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur text-xs font-bold text-white border border-white/10">
                                        {project.category}
                                    </span>
                                    <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur text-sm font-bold text-neon-cyan border border-neon-cyan/20">
                                        {project.difficulty}
                                    </span>
                                </div>
                                <div className="absolute bottom-3 right-4 text-xs text-zinc-300 bg-black/70 px-2 py-1 rounded backdrop-blur">
                                    {project.duration}
                                </div>
                            </div>

                            {/* Project Content */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white group-hover:neon-text-cyan transition-colors mb-2">
                                    {project.title}
                                </h3>
                                <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
                                    {project.desc}
                                </p>

                                {/* Skills */}
                                <div className="mb-4">
                                    <p className="text-xs text-zinc-500 font-medium mb-2">Skills Learned:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.skills.map((skill, idx) => (
                                            <span key={idx} className="px-2 py-1 rounded text-xs bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <button className="w-full py-2.5 rounded-lg bg-neon-cyan/10 hover:bg-neon-cyan/20 text-neon-cyan text-sm font-medium transition-colors border border-neon-cyan/30">
                                    View Full Details →
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Info Section */}
                <section className="mt-24 bg-gradient-to-r from-neon-cyan/10 to-neon-pink/10 border neon-border-cyan rounded-2xl p-12 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">All Projects Include:</h2>
                    <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                        <div>
                            <div className="text-2xl mb-2">📋</div>
                            <p className="text-zinc-400">Complete project guide with steps</p>
                        </div>
                        <div>
                            <div className="text-2xl mb-2">🎓</div>
                            <p className="text-zinc-400">Educational explanations at each step</p>
                        </div>
                        <div>
                            <div className="text-2xl mb-2">💻</div>
                            <p className="text-zinc-400">Code and design files to download</p>
                        </div>
                        <div>
                            <div className="text-2xl mb-2">🎯</div>
                            <p className="text-zinc-400">Clear learning objectives</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
