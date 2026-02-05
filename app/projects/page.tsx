export default function ProjectsPage() {
    const projects = [
        {
            title: "Blinking LED Game",
            category: "Basics",
            difficulty: "Starter",
            desc: "Learn the fundamentals with the 'Hello World' of electronics. Control LEDs and build a reaction time game.",
            image: "bg-gradient-to-br from-green-900 to-emerald-900"
        },
        {
            title: "Electric Circuit Builder",
            category: "Fundamentals",
            difficulty: "Beginner",
            desc: "Build real circuits with resistors, capacitors, and transistors. Learn Ohm's Law and circuit design.",
            image: "bg-gradient-to-br from-yellow-900 to-orange-900"
        },
        {
            title: "Smart Weather Station",
            category: "IoT",
            difficulty: "Intermediate",
            desc: "Build a device that measures temperature, humidity, and pressure. Send data to cloud and visualize it in a dashboard.",
            image: "bg-gradient-to-br from-blue-900 to-cyan-900"
        },
        {
            title: "Line Follower Robot",
            category: "Robotics",
            difficulty: "Intermediate",
            desc: "Build a robot chassis and program it to automatically follow a path using IR sensors.",
            image: "bg-gradient-to-br from-red-900 to-orange-900"
        },
        {
            title: "Smart Home Control Hub",
            category: "IoT",
            difficulty: "Advanced",
            desc: "Control lights, fans, and appliances from a web app. Learn WiFi communication and relay circuits.",
            image: "bg-gradient-to-br from-purple-900 to-indigo-900"
        },
        {
            title: "Autonomous Navigation Bot",
            category: "Robotics",
            difficulty: "Advanced",
            desc: "Build a robot that maps its environment and navigates itself using ultrasonic sensors and decision algorithms.",
            image: "bg-gradient-to-br from-pink-900 to-rose-900"
        }
    ];

    return (
        <div className="container mx-auto px-6 py-12">
            <header className="mb-16">
                <h1 className="text-4xl md:text-5xl font-bold font-outfit text-white dark:text-white light:text-black mb-4">Project Gallery</h1>
                <p className="text-zinc-400 dark:text-zinc-400 light:text-zinc-600">Real projects you'll build in our camp. From circuits to IoT systems and autonomous robots.</p>
            </header>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, index) => (
                    <div key={index} className="group rounded-2xl bg-zinc-900 dark:bg-zinc-900 light:bg-white border border-zinc-800 dark:border-zinc-800 light:border-gray-200 overflow-hidden hover:border-cyan-500/50 transition-all hover:translate-y-[-4px]">
                        <div className={`h-48 ${project.image} relative`}>
                            <div className="absolute top-4 left-4">
                                <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur text-xs font-bold text-white border border-white/10">
                                    {project.category}
                                </span>
                            </div>
                        </div>
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-xl font-bold text-white dark:text-white light:text-black group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                                <span className="text-xs font-medium text-zinc-500 dark:text-zinc-500 light:text-zinc-600 px-2 py-1 rounded bg-zinc-950 dark:bg-zinc-950 light:bg-gray-100 border border-zinc-900 dark:border-zinc-900 light:border-gray-200">
                                    {project.difficulty}
                                </span>
                            </div>
                            <p className="text-zinc-400 dark:text-zinc-400 light:text-zinc-600 text-sm mb-6 line-clamp-2">
                                {project.desc}
                            </p>
                            <button className="w-full py-2.5 rounded-lg bg-zinc-800 dark:bg-zinc-800 light:bg-gray-200 hover:bg-zinc-700 dark:hover:bg-zinc-700 light:hover:bg-gray-300 text-white dark:text-white light:text-black text-sm font-medium transition-colors">
                                View Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
