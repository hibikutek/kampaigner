import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <section id="features" className="py-24 bg-surface/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Everything you need to run the perfect game</h2>
            <p className="mt-4 text-white/60">Built for GMs who prioritize pacing and player immersion over worldbuilding databases.</p>
          </div>

          {/* Feature Grid would go here, maybe independent component later */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Session Reports", desc: "Automated, collaborative logs of every adventure." },
              { title: "Thread Tracking", desc: "Visualize plot hooks and their resolution status." },
              { title: "Player Portal", desc: "Mobile-friendly view for players to check loom and loot." }
            ].map((f, i) => (
              <div key={i} className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
                <h3 className="text-xl font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-white/60">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
