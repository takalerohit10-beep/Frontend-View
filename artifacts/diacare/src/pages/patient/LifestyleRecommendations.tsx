import { Sidebar } from "@/components/layout/Sidebar";
import { lifestyleRecommendations } from "@/lib/mockData";
import { useAuth } from "@/contexts/AuthContext";
import { Apple, Activity, Moon, Brain, Droplets } from "lucide-react";

export default function LifestyleRecommendations() {
  const { user } = useAuth();
  
  const iconMap: Record<string, React.ReactNode> = {
    Apple: <Apple className="h-6 w-6 text-[#E27D60]" />,
    Activity: <Activity className="h-6 w-6 text-[#4A7c59]" />,
    Moon: <Moon className="h-6 w-6 text-indigo-500" />,
    Brain: <Brain className="h-6 w-6 text-purple-500" />,
    Droplets: <Droplets className="h-6 w-6 text-blue-500" />,
  };

  return (
    <div className="flex h-screen bg-[#F9F8F6] overflow-hidden font-sans">
      <Sidebar role="Patient" />
      <div className="flex-1 overflow-auto p-6 md:p-8">
        <header className="mb-8 animate-fade-up stagger-1">
          <h1 className="text-3xl font-serif font-bold text-foreground">Lifestyle & Wellness</h1>
          <p className="text-muted-foreground">Personalized AI recommendations to improve your daily metrics.</p>
        </header>

        <div className="bg-[#4A7c59] rounded-2xl p-8 text-white mb-8 relative overflow-hidden animate-fade-up stagger-2 shadow-md">
          <div className="relative z-10">
            <h2 className="text-2xl font-serif font-semibold mb-2">Hello, {user?.name.split(" ")[0]}</h2>
            <p className="text-green-100 max-w-2xl text-lg mb-6">Your overall wellness score has improved by 4% this week. Keep up the great work with your post-meal activity!</p>
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl text-sm font-medium">
              Wellness Score: <strong className="ml-2 text-xl">82/100</strong>
            </div>
          </div>
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-1/4 translate-y-1/4">
            <Activity className="h-64 w-64" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4 animate-fade-up stagger-3">
            <h3 className="font-serif font-semibold text-xl mb-4">Recommended Actions</h3>
            {lifestyleRecommendations.map((rec) => (
              <div key={rec.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-6 hover:border-[#4A7c59]/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                  {iconMap[rec.icon]}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{rec.category}</span>
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                      rec.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                      rec.priority === 'medium' ? 'bg-blue-100 text-blue-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {rec.priority.toUpperCase()} PRIORITY
                    </span>
                  </div>
                  <h4 className="text-lg font-semibold text-slate-800 mb-2">{rec.title}</h4>
                  <p className="text-slate-600 text-sm mb-3">{rec.description}</p>
                  <div className="text-xs font-medium text-[#4A7c59] bg-[#4A7c59]/10 px-3 py-1.5 rounded-lg inline-block">
                    Impact: {rec.impact}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="animate-fade-up stagger-4">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm sticky top-6">
              <h3 className="font-serif font-semibold text-lg mb-6">Weekly Goal Progress</h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-700">Exercise (150 mins)</span>
                    <span className="text-[#4A7c59] font-bold">120m</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5">
                    <div className="bg-[#4A7c59] h-2.5 rounded-full" style={{ width: '80%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-700">Nutrition Goals</span>
                    <span className="text-[#E27D60] font-bold">4/7 days</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5">
                    <div className="bg-[#E27D60] h-2.5 rounded-full" style={{ width: '57%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-700">Sleep (7+ hrs)</span>
                    <span className="text-indigo-500 font-bold">5/7 days</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5">
                    <div className="bg-indigo-500 h-2.5 rounded-full" style={{ width: '71%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-700">Hydration</span>
                    <span className="text-blue-500 font-bold">100%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5">
                    <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: '100%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
