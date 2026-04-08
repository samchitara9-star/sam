import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Activity, Target, Zap, TrendingUp, Info } from "lucide-react";
import type { AnalysisResult } from "@/services/gemini";

interface AnalysisDashboardProps {
  result: AnalysisResult;
  onReset: () => void;
}

export default function AnalysisDashboard({ result, onReset }: AnalysisDashboardProps) {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-12">
          <div className="space-y-4">
            <Badge className="bg-[#F27D26] text-white rounded-none uppercase tracking-widest px-4 py-1">
              Analysis Complete
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-none">
              Physique <br />
              <span className="text-[#F27D26]">Breakdown</span>
            </h1>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onReset}
            className="text-gray-500 hover:text-white uppercase tracking-widest text-xs font-bold border-b border-gray-500 hover:border-white pb-1 transition-all"
          >
            New Analysis
          </motion.button>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Core Stats */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <StatCard
                icon={<Activity className="w-5 h-5 text-[#F27D26]" />}
                label="Muscle Mass"
                value={`${result.muscleMassPercentage}%`}
                progress={result.muscleMassPercentage}
                description="Total estimated lean muscle tissue relative to body weight."
              />
              <StatCard
                icon={<Target className="w-5 h-5 text-blue-500" />}
                label="Body Fat"
                value={`${result.bodyFatPercentage}%`}
                progress={result.bodyFatPercentage}
                description="Estimated subcutaneous and visceral fat percentage."
                color="bg-blue-500"
              />
            </div>

            <Card className="bg-white/[0.02] border-white/5 rounded-none p-8">
              <h3 className="text-2xl font-bold uppercase italic tracking-tight mb-6 flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-[#F27D26]" />
                Physique Summary
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed font-light italic">
                "{result.summary}"
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <div className="px-6 py-3 bg-white/5 border border-white/10">
                  <span className="text-xs text-gray-500 uppercase tracking-widest block mb-1">Definition</span>
                  <span className="text-xl font-bold uppercase italic tracking-tight">{result.muscleDefinition}</span>
                </div>
                <div className="px-6 py-3 bg-white/5 border border-white/10">
                  <span className="text-xs text-gray-500 uppercase tracking-widest block mb-1">Fitness Level</span>
                  <span className="text-xl font-bold uppercase italic tracking-tight">{result.fitnessLevel}</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column: Recommendations */}
          <div className="space-y-8">
            <Card className="bg-[#F27D26] text-white rounded-none p-8 h-full">
              <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-8 flex items-center gap-3">
                <Zap className="w-6 h-6" />
                AI Recommendations
              </h3>
              <ul className="space-y-6">
                {result.recommendations.map((rec, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4 items-start"
                  >
                    <div className="w-6 h-6 rounded-full bg-black/20 flex items-center justify-center shrink-0 mt-1">
                      <span className="text-[10px] font-bold">{i + 1}</span>
                    </div>
                    <p className="text-sm font-medium leading-snug">{rec}</p>
                  </motion.li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, progress, description, color = "bg-[#F27D26]" }: any) {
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
      <Progress value={progress} className={`h-1 rounded-none bg-white/10 ${color}`} />
      <p className="mt-6 text-xs text-gray-500 leading-relaxed uppercase tracking-wider">
        {description}
      </p>
    </Card>
  );
}
