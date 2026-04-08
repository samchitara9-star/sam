import React from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Activity, Zap, Target, Shield } from "lucide-react";

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-6">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/80 to-[#050505]" />
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
            alt="Fitness Background"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 max-w-5xl w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-[1px] w-12 bg-[#F27D26]" />
              <span className="text-[#F27D26] uppercase tracking-[0.3em] text-xs font-bold">
                Next-Gen Fitness AI
              </span>
              <div className="h-[1px] w-12 bg-[#F27D26]" />
            </div>

            <h1 className="text-6xl md:text-8xl font-black uppercase leading-[0.9] tracking-tighter italic">
              Analyze Your <br />
              <span className="text-[#F27D26]">Muscle Mass</span>
            </h1>

            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-light">
              Using advanced Vision AI to provide instant, accurate body composition analysis. 
              No expensive scans, just your camera.
            </p>

            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                onClick={onStart}
                size="lg"
                className="bg-[#F27D26] hover:bg-[#d96a1b] text-white px-10 py-8 text-xl font-bold rounded-none skew-x-[-12deg] transition-all hover:scale-105"
              >
                <span className="skew-x-[12deg] flex items-center gap-2">
                  START ANALYSIS <ArrowRight className="w-6 h-6" />
                </span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/20 text-white px-10 py-8 text-xl font-bold rounded-none skew-x-[-12deg] hover:bg-white/10 transition-all"
              >
                <span className="skew-x-[12deg]">LEARN MORE</span>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-10 left-10 hidden lg:block">
          <div className="text-xs font-mono text-white/30 space-y-1 uppercase tracking-widest">
            <p>Model: Gemini 3 Flash</p>
            <p>Latency: ~1.2s</p>
            <p>Accuracy: 94.2%</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard
            icon={<Activity className="w-8 h-8 text-[#F27D26]" />}
            title="Vision Analysis"
            description="Our AI identifies muscle groups and estimates volume from a single photo."
          />
          <FeatureCard
            icon={<Zap className="w-8 h-8 text-[#F27D26]" />}
            title="Instant Results"
            description="Get your body composition breakdown in seconds, not days."
          />
          <FeatureCard
            icon={<Target className="w-8 h-8 text-[#F27D26]" />}
            title="Goal Tracking"
            description="Compare your current physique against your ideal profile benchmarks."
          />
          <FeatureCard
            icon={<Shield className="w-8 h-8 text-[#F27D26]" />}
            title="Privacy First"
            description="Images are processed securely and never stored on our servers."
          />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all group"
    >
      <div className="mb-6">{icon}</div>
      <h3 className="text-xl font-bold mb-3 uppercase italic tracking-tight group-hover:text-[#F27D26] transition-colors">
        {title}
      </h3>
      <p className="text-gray-500 leading-relaxed">{description}</p>
    </motion.div>
  );
}
