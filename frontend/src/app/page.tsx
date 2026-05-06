import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      
      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 blur-[120px] rounded-full -z-10" />
        <div className="container mx-auto px-6 text-center">
          <div className="glass-dark p-12 md:p-20 rounded-[3rem] border border-white/10 max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready to revolutionize your <br />
              <span className="text-gradient">research workflow?</span>
            </h2>
            <p className="text-zinc-400 text-lg mb-10 max-w-2xl mx-auto">
              Join thousands of researchers, students, and professionals who use 
              ResearchAI to save hours every week.
            </p>
            <button className="bg-white text-black font-bold px-10 py-5 rounded-2xl text-xl hover:bg-zinc-200 transition-colors shadow-2xl shadow-white/10">
              Get Started for Free
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center text-zinc-500 text-sm">
        <p>© 2024 ResearchAI. Built with Next.js, FastAPI & LangChain.</p>
      </footer>
    </main>
  );
}
