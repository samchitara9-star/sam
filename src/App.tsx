/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import LandingPage from "./components/LandingPage";
import UploadDialog from "./components/UploadDialog";
import AnalysisDashboard from "./components/AnalysisDashboard";
import IdealProfile from "./components/IdealProfile";
import { analyzeMuscleMass, type AnalysisResult } from "./services/gemini";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, Target, User } from "lucide-react";

type View = "landing" | "analysis" | "ideal";

export default function App() {
  const [view, setView] = useState<View>("landing");
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleStart = () => {
    setIsUploadOpen(true);
  };

  const handleUpload = async (base64: string, mimeType: string) => {
    setIsAnalyzing(true);
    try {
      const data = await analyzeMuscleMass(base64, mimeType);
      setResult(data);
      setView("analysis");
      setIsUploadOpen(false);
    } catch (error) {
      console.error(error);
      alert("Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setView("landing");
  };

  if (view === "landing") {
    return (
      <>
        <LandingPage onStart={handleStart} />
        <UploadDialog
          isOpen={isUploadOpen}
          onClose={() => setIsUploadOpen(false)}
          onUpload={handleUpload}
          isAnalyzing={isAnalyzing}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col">
      {/* Global Navigation */}
      <nav className="sticky top-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={handleReset}
          >
            <div className="w-8 h-8 bg-[#F27D26] flex items-center justify-center skew-x-[-12deg]">
              <Activity className="w-5 h-5 text-white skew-x-[12deg]" />
            </div>
            <span className="font-black uppercase italic tracking-tighter text-xl group-hover:text-[#F27D26] transition-colors">
              MuscleScan <span className="text-[#F27D26]">AI</span>
            </span>
          </div>

          <Tabs value={view} onValueChange={(v) => setView(v as View)} className="w-auto">
            <TabsList className="bg-white/5 border border-white/10 rounded-none h-10 p-1">
              <TabsTrigger 
                value="analysis" 
                className="rounded-none text-[10px] font-bold uppercase tracking-widest px-4 data-[state=active]:bg-[#F27D26] data-[state=active]:text-white"
              >
                <Activity className="w-3 h-3 mr-2" />
                Analysis
              </TabsTrigger>
              <TabsTrigger 
                value="ideal" 
                className="rounded-none text-[10px] font-bold uppercase tracking-widest px-4 data-[state=active]:bg-[#F27D26] data-[state=active]:text-white"
              >
                <Target className="w-3 h-3 mr-2" />
                Ideal Profile
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="hidden md:flex items-center gap-4">
            <div className="text-right">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Status</p>
              <p className="text-xs font-bold text-green-500 uppercase">System Online</p>
            </div>
            <div className="w-10 h-10 bg-white/5 border border-white/10 flex items-center justify-center">
              <User className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {view === "analysis" && result && (
          <AnalysisDashboard result={result} onReset={handleReset} />
        )}
        {view === "ideal" && <IdealProfile />}
      </main>

      <UploadDialog
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUpload={handleUpload}
        isAnalyzing={isAnalyzing}
      />
    </div>
  );
}

