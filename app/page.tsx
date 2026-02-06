import Hero from "@/components/Hero";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Stats Section */}
      <section className="py-8 sm:py-12 md:py-16 bg-black relative">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            <StatCard number="500+" label="Students Trained" />
            <StatCard number="50+" label="Projects Completed" />
            <StatCard number="10+" label="Years Experience" />
            <StatCard number="95%" label="Success Rate" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 md:py-24 relative bg-black">
        <div className="absolute inset-0 neon-grid-bg opacity-20"></div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-outfit mb-3 sm:mb-4">
              Why <span className="neon-text-cyan">Micro Labz</span> Stands Out
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base md:text-lg px-4">
              We combine cutting-edge curriculum with hands-on experience
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            <FeatureCard
              icon="⚡"
              title="Learn Fundamentals"
              description="Master voltage, current, resistance, and circuit theory. Understand how every device works from the ground up."
              color="pink"
            />
            <FeatureCard
              icon="🤖"
              title="Build Real Projects"
              description="Construct actual devices: LED circuits, IoT systems, robotics, and autonomous bots. Learn by doing, not just watching."
              color="cyan"
            />
            <FeatureCard
              icon="💡"
              title="Get Industry Skills"
              description="Develop problem-solving, critical thinking, and engineering mindset. Skills employers want for tech careers."
              color="purple"
            />
            <FeatureCard
              icon="👨‍🏫"
              title="Expert Mentors"
              description="Learn from industry professionals with real-world experience in embedded systems and IoT development."
              color="green"
            />
            <FeatureCard
              icon="🏆"
              title="Certificates & Portfolio"
              description="Earn recognized certificates and build a portfolio of completed projects to showcase to universities and employers."
              color="cyan"
            />
            <FeatureCard
              icon="🚀"
              title="Career Pathways"
              description="Get guidance on electronics, robotics, AI/ML careers. Connect with industry partners for internships and jobs."
              color="pink"
            />
          </div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-black relative overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-neon-cyan/10 blur-3xl animate-glow-pulse-cyan"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 rounded-full bg-neon-pink/10 blur-3xl animate-glow-pulse-pink"></div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-outfit mb-3 sm:mb-4">
              Our <span className="neon-text-purple">Learning Path</span>
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base md:text-lg px-4">
              Progress from basics to advanced systems at your own pace
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
            <PathCard step="1" title="Fundamentals" description="Circuits, Ohm's Law, components" color="cyan" />
            <PathCard step="2" title="Microcontrollers" description="Arduino, coding, sensors" color="purple" />
            <PathCard step="3" title="Systems" description="IoT, networking, integration" color="pink" />
            <PathCard step="4" title="Advanced" description="Robotics, AI, autonomous systems" color="green" />
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-12 sm:py-16 md:py-24 bg-black relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 lg:gap-16">
            <div className="flex-1">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-outfit mb-4 sm:mb-6">
                Why Choose <span className="neon-text-cyan">Micro Labz</span>?
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 mb-4 sm:mb-6 leading-relaxed">
                We believe in learning by doing. Our curriculum is designed to be 80% practical. You'll gain real skills and completed projects, not just theory. Every student gets personalized attention and guidance.
              </p>
              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                <ListItem text="Expert mentors from the industry" color="pink" />
                <ListItem text="Industry-standard equipment and tools" color="cyan" />
                <ListItem text="100% project-based learning" color="purple" />
                <ListItem text="Internationally recognized certificate" color="green" />
                <ListItem text="Career guidance and job placement support" color="cyan" />
              </ul>
              <Link href="/about" className="inline-block px-6 sm:px-8 py-2 sm:py-3 rounded-full neon-border-cyan bg-neon-cyan/10 text-neon-cyan font-bold transition-all hover:scale-105 hover:bg-neon-cyan/20 text-sm sm:text-base">
                Learn More About Us →
              </Link>
            </div>
            <div className="flex-1 relative">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-zinc-900 to-black overflow-hidden relative border border-zinc-800">
                <div className="absolute inset-0 flex items-center justify-center text-zinc-700 font-mono">
                  [Image: Students in electronics lab]
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="neon-text-cyan font-bold text-lg">Expert Instructors Available</div>
                  <div className="text-zinc-400 text-sm">Live workshops & online classes</div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-neon-cyan/20 rounded-full blur-2xl animate-glow-pulse-cyan"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-black relative overflow-hidden">
        <div className="absolute inset-0 neon-grid-bg opacity-40"></div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-outfit mb-4 sm:mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto mb-8 sm:mb-10 text-sm sm:text-base md:text-lg px-4">
            Join hundreds of students who are building the future. Start with basics or jump into projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center w-full sm:w-auto px-4 sm:px-0">
            <Link
              href="/basics"
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full neon-border-cyan bg-neon-cyan/10 text-neon-cyan font-bold transition-all hover:scale-105 hover:bg-neon-cyan/20 text-sm sm:text-base md:text-lg"
            >
              Start Learning Today
            </Link>
            <Link
              href="/career"
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full neon-border-pink bg-neon-pink/10 text-neon-pink font-bold transition-all hover:scale-105 hover:bg-neon-pink/20 text-sm sm:text-base md:text-lg"
            >
              Explore Career Paths
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function StatCard({ number, label }: { number: string, label: string }) {
  return (
    <div className="text-center">
      <div className="text-2xl sm:text-3xl md:text-4xl font-bold neon-text-cyan mb-1 sm:mb-2">{number}</div>
      <div className="text-zinc-400 text-xs sm:text-sm md:text-base">{label}</div>
    </div>
  );
}

function FeatureCard({ icon, title, description, color }: { icon: string, title: string, description: string, color: 'pink' | 'cyan' | 'purple' | 'green' }) {
  const borderClass = `neon-border-${color}`;
  const textClass = `neon-text-${color}`;
  const animClass = `animate-glow-pulse-${color}`;

  return (
    <div className={`p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl bg-black/50 ${borderClass} ${animClass} transition-all group hover:scale-105 border`}>
      <div className="text-3xl sm:text-4xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 inline-block">{icon}</div>
      <h3 className={`text-base sm:text-lg md:text-xl font-bold ${textClass} mb-2 sm:mb-3 transition-colors`}>{title}</h3>
      <p className="text-zinc-400 leading-relaxed text-xs sm:text-sm">{description}</p>
    </div>
  );
}

function PathCard({ step, title, description, color }: { step: string, title: string, description: string, color: 'pink' | 'cyan' | 'purple' | 'green' }) {
  const borderClass = `neon-border-${color}`;
  const textClass = `neon-text-${color}`;

  return (
    <div className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-black/50 ${borderClass} border relative group hover:scale-105 transition-all`}>
      <div className={`absolute top-3 sm:top-4 right-3 sm:right-4 w-8 sm:w-10 h-8 sm:h-10 rounded-full ${textClass} border ${borderClass} flex items-center justify-center font-bold text-xs sm:text-sm`}>{step}</div>
      <h3 className={`text-base sm:text-lg md:text-xl font-bold ${textClass} mb-1 sm:mb-2`}>{title}</h3>
      <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function ListItem({ text, color }: { text: string, color: 'pink' | 'cyan' | 'purple' | 'green' }) {
  const borderClass = `neon-border-${color}`;
  const textClass = `neon-text-${color}`;
  const bgClass = `bg-neon-${color}/10`;

  return (
    <li className="flex items-start gap-2 sm:gap-3 text-zinc-300 text-sm sm:text-base">
      <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full ${bgClass} ${borderClass} flex items-center justify-center ${textClass} text-xs font-bold flex-shrink-0 mt-0.5`}>✓</div>
      <span>{text}</span>
    </li>
  );
}
