export default function CareerPage() {
    return (
        <div className="container mx-auto px-6 py-12">
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold font-outfit text-white dark:text-white light:text-black mb-6">
                        Career Pathways
                    </h1>
                    <p className="text-lg text-zinc-400 dark:text-zinc-400 light:text-zinc-600 mb-8 leading-relaxed">
                        The skills you learn here are the foundation for careers in the fastest-growing fields of technology.
                        From smart devices to autonomous vehicles. From robotics to IoT systems—electronics and automation are everywhere.
                    </p>
                    <div className="flex flex-col gap-4">
                        <CareerPath
                            title="Embedded Systems Engineer"
                            desc="Design microcontroller systems and firmware for IoT devices, vehicles, and industrial equipment."
                        />
                        <CareerPath
                            title="Robotics & Automation Engineer"
                            desc="Build autonomous robots, drones, and automation systems that solve real-world problems."
                        />
                        <CareerPath
                            title="IoT Architect"
                            desc="Design connected systems, from smart homes to industrial IoT and smart cities."
                        />
                        <CareerPath
                            title="Autonomous Vehicles Engineer"
                            desc="Develop self-driving technology, perception systems, and decision algorithms."
                        />
                        <CareerPath
                            title="Hardware Designer"
                            desc="Create PCB layouts, schematics, and prototypes from concept to production."
                        />
                    </div>
                </div>
                <div className="relative">
                    <div className="aspect-[4/5] rounded-2xl bg-zinc-900 border border-zinc-800 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80"></div>
                        <div className="absolute bottom-8 left-8 right-8">
                            <div className="text-4xl font-bold text-white mb-2">94%</div>
                            <p className="text-zinc-400 text-sm">of our past campers pursued Engineering degrees.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-zinc-900/30 dark:bg-zinc-900/30 light:bg-white/30 border border-zinc-800 dark:border-zinc-800 light:border-gray-200 rounded-3xl p-12 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
                <h2 className="text-3xl font-bold text-white dark:text-white light:text-black mb-6">Start Your Journey Today</h2>
                <p className="text-zinc-400 dark:text-zinc-400 light:text-zinc-600 max-w-2xl mx-auto mb-8">
                    "The best way to predict the future is to build it."
                </p>
                <button className="px-8 py-4 rounded-full bg-white dark:bg-white light:bg-black text-black dark:text-black light:text-white font-bold hover:bg-zinc-200 dark:hover:bg-zinc-200 light:hover:bg-zinc-800 transition-colors">
                    Download Career Guide
                </button>
            </div>
        </div>
    );
}

function CareerPath({ title, desc }: { title: string, desc: string }) {
    return (
        <div className="p-6 rounded-xl bg-zinc-900 dark:bg-zinc-900 light:bg-white border border-zinc-800 dark:border-zinc-800 light:border-gray-200 hover:border-cyan-500/30 transition-colors">
            <h3 className="font-bold text-white dark:text-white light:text-black text-lg mb-2">{title}</h3>
            <p className="text-sm text-zinc-400 dark:text-zinc-400 light:text-zinc-600">{desc}</p>
        </div>
    );
}
