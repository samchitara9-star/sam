import { motion } from "motion/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Target, Zap, TrendingUp, Info } from "lucide-react";

const profiles = [
  {
    id: "beginner",
    name: "Beginner",
    muscleMass: "30-35%",
    bodyFat: "18-25%",
    definition: "Low",
    focus: "Foundational strength and movement patterns.",
    benchmarks: ["Bodyweight Squats", "Push-ups", "Plank (1 min)"],
  },
  {
    id: "intermediate",
    name: "Intermediate",
    muscleMass: "35-40%",
    bodyFat: "12-18%",
    definition: "Moderate",
    focus: "Hypertrophy and progressive overload.",
    benchmarks: ["Bench Press (1x BW)", "Squat (1.5x BW)", "Deadlift (2x BW)"],
  },
  {
    id: "advanced",
    name: "Advanced",
    muscleMass: "40-45%",
    bodyFat: "8-12%",
    definition: "High",
    focus: "Specialization and peak performance.",
    benchmarks: ["Muscle-ups", "Strict Overhead Press (0.75x BW)", "Weighted Dips"],
  },
  {
    id: "elite",
    name: "Elite",
    muscleMass: "45%+",
    bodyFat: "6-9%",
    definition: "Extreme",
    focus: "Maintenance and marginal gains.",
    benchmarks: ["National Level Strength", "Professional Aesthetics", "Optimal Symmetry"],
  },
];

export default function IdealProfile() {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="space-y-4 border-b border-white/10 pb-12">
          <Badge className="bg-[#F27D26] text-white rounded-none uppercase tracking-widest px-4 py-1">
            Benchmarks
          </Badge>
          <h1 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-none">
            Ideal <br />
            <span className="text-[#F27D26]">Profiles</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl font-light">
            Compare your results against these industry-standard benchmarks for natural athletes.
          </p>
        </div>

        <Tabs defaultValue="intermediate" className="w-full">
          <TabsList className="bg-white/5 border border-white/10 p-1 h-auto flex flex-wrap gap-2 rounded-none">
            {profiles.map((p) => (
              <TabsTrigger
                key={p.id}
                value={p.id}
                className="flex-1 py-4 px-6 text-xs font-bold uppercase tracking-widest rounded-none data-[state=active]:bg-[#F27D26] data-[state=active]:text-white transition-all"
              >
                {p.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {profiles.map((p) => (
            <TabsContent key={p.id} value={p.id} className="mt-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8"
              >
                <div className="lg:col-span-2 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <BenchmarkCard
                      icon={<Activity className="w-5 h-5 text-[#F27D26]" />}
                      label="Target Muscle Mass"
                      value={p.muscleMass}
                    />
                    <BenchmarkCard
                      icon={<Target className="w-5 h-5 text-blue-500" />}
                      label="Target Body Fat"
                      value={p.bodyFat}
                    />
                  </div>
                  <Card className="bg-white/[0.02] border-white/5 rounded-none p-8">
                    <h3 className="text-2xl font-bold uppercase italic tracking-tight mb-6 flex items-center gap-3">
                      <TrendingUp className="w-6 h-6 text-[#F27D26]" />
                      Training Focus
                    </h3>
                    <p className="text-gray-400 text-lg leading-relaxed font-light italic">
                      "{p.focus}"
                    </p>
                  </Card>
                </div>

                <Card className="bg-white/[0.02] border-white/5 rounded-none p-8">
                  <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-8 flex items-center gap-3">
                    <Zap className="w-6 h-6 text-[#F27D26]" />
                    Benchmarks
                  </h3>
                  <ul className="space-y-6">
                    {p.benchmarks.map((bench, i) => (
                      <li key={i} className="flex gap-4 items-start">
                        <div className="w-6 h-6 rounded-full bg-[#F27D26]/20 flex items-center justify-center shrink-0 mt-1">
                          <span className="text-[10px] font-bold text-[#F27D26]">{i + 1}</span>
                        </div>
                        <p className="text-sm font-medium leading-snug">{bench}</p>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}

function BenchmarkCard({ icon, label, value }: any) {
  return (
    <Card className="bg-white/[0.02] border-white/5 rounded-none p-8 group hover:bg-white/[0.04] transition-all">
      <div className="flex justify-between items-start mb-6">
        <div className="p-3 bg-white/5 rounded-none group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <div className="text-right">
          <span className="text-xs text-gray-500 uppercase tracking-widest block mb-1">{label}</span>
          <span className="text-4xl font-black italic tracking-tighter">{value}</span>
        </div>
      </div>
    </Card>
  );
}
