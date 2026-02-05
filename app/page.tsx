import Hero from "@/components/Hero";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Features Section */}
      <section className="py-24 relative bg-black">
        {/* Neon Grid Background */}
        <div className="absolute inset-0 neon-grid-bg opacity-30"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon="⚡"
              title="Learn Fundamentals"
              description="Understand voltage, current, and resistance. Know how devices work from the ground up."
              color="pink"
            />
            <FeatureCard
              icon="🤖"
              title="Hands-On Projects"
              description="Build real devices, from LED circuits to autonomous robots. Learn by doing."
              color="cyan"
            />
            <FeatureCard
              icon="💡"
              title="Future Skills"
              description="Develop critical thinking, problem-solving, and engineering skills for tomorrow."
              color="purple"
            />
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-24 bg-black relative overflow-hidden">
        {/* Floating Neon Orbs */}
        <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-neon-green/15 blur-3xl animate-glow-pulse-green"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-neon-purple/15 blur-3xl animate-glow-pulse-purple"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-6">
                Why Choose <span className="neon-text-cyan">Micro Labz</span>?
              </h2>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                We believe in learning by doing. Our curriculum is designed to be 80% practical. You'll gain real skills and completed projects, not just theory.
              </p>
              <ul className="space-y-4 mb-8">
                <ListItem text="Expert mentors from the industry" color="pink" />
                <ListItem text="Industry-standard equipment" color="cyan" />
                <ListItem text="Project-based learning" color="purple" />
                <ListItem text="Certificate of completion" color="green" />
              </ul>
              <Link href="/about" className="neon-text-cyan hover:neon-text-pink font-medium inline-flex items-center gap-2 group transition-all">
                Learn more about us
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
            <div className="flex-1 relative">
              <div className="aspect-video rounded-2xl bg-zinc-900 neon-border-rainbow overflow-hidden relative">
                {/* Placeholder for an image */}
                <div className="absolute inset-0 flex items-center justify-center text-zinc-700 font-mono">
                  [Image: Students building robots]
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="neon-text-pink font-bold text-lg animate-neon-pulse">Live Workshops Mon-Fri</div>
                  <div className="text-zinc-400 text-sm">At our electronics lab</div>
                </div>
              </div>
              {/* Decorative neon elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-neon-cyan/20 rounded-full blur-2xl animate-glow-pulse-cyan"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-neon-pink/20 rounded-full blur-3xl animate-glow-pulse-pink"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function FeatureCard({ icon, title, description, color }: { icon: string, title: string, description: string, color: 'pink' | 'cyan' | 'purple' | 'green' }) {
  const borderClass = `neon-border-${color}`;
  const textClass = `neon-text-${color}`;
  const animClass = `animate-glow-pulse-${color}`;

  return (
    <div className={`p-8 rounded-2xl bg-black/50 ${borderClass} ${animClass} transition-all group hover:scale-105`}>
      <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300 inline-block animate-neon-pulse">{icon}</div>
      <h3 className={`text-xl font-bold ${textClass} mb-3 transition-colors`}>{title}</h3>
      <p className="text-zinc-400 leading-relaxed">{description}</p>
    </div>
  );
}

function ListItem({ text, color }: { text: string, color: 'pink' | 'cyan' | 'purple' | 'green' }) {
  const borderClass = `neon-border-${color}`;
  const textClass = `neon-text-${color}`;
  const bgClass = `bg-neon-${color}/10`;

  return (
    <li className="flex items-center gap-3 text-zinc-300">
      <div className={`w-5 h-5 rounded-full ${bgClass} ${borderClass} flex items-center justify-center ${textClass} text-xs`}>✓</div>
      {text}
    </li>
  );
}
