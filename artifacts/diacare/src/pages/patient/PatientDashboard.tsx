import { Sidebar } from "@/components/layout/Sidebar";
import { RiskGauge } from "@/components/charts/RiskGauge";
import { healthStats, glucoseData, weeklyGlucose, complications } from "@/lib/mockData";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Activity, Droplets, Target, Timer } from "lucide-react";

export default function PatientDashboard() {
  return (
    <div className="flex h-screen bg-[#F9F8F6] overflow-hidden font-sans">
      <Sidebar role="Patient" />
      <div className="flex-1 overflow-auto p-6 md:p-8">
        <header className="mb-8 animate-fade-up stagger-1">
          <h1 className="text-3xl font-serif font-bold text-foreground">Overview</h1>
          <p className="text-muted-foreground">Your real-time health and AI predictions.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-6">
          {/* Risk Score */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm col-span-1 flex flex-col animate-fade-up stagger-2">
            <h2 className="text-lg font-serif font-semibold mb-4 text-center">Complication Risk</h2>
            <div className="h-40 flex-1 relative">
              <RiskGauge score={healthStats.riskScore} />
            </div>
          </div>

          {/* Stats Strip */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3 grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-up stagger-2">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-center">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Droplets className="h-5 w-5 text-[#4A7c59]" />
                <span className="font-medium text-sm">Current Glucose</span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-serif font-bold text-foreground">{healthStats.currentGlucose}</span>
                <span className="text-sm text-muted-foreground mb-1">mg/dL</span>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-center">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Target className="h-5 w-5 text-[#E27D60]" />
                <span className="font-medium text-sm">HbA1c</span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-serif font-bold text-foreground">{healthStats.hba1c}</span>
                <span className="text-sm text-muted-foreground mb-1">%</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-center">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Timer className="h-5 w-5 text-[#4A7c59]" />
                <span className="font-medium text-sm">Time in Range</span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-serif font-bold text-foreground">{healthStats.timeInRange}</span>
                <span className="text-sm text-muted-foreground mb-1">%</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-center">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Activity className="h-5 w-5 text-[#E27D60]" />
                <span className="font-medium text-sm">Avg Glucose</span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-serif font-bold text-foreground">{healthStats.avgGlucose}</span>
                <span className="text-sm text-muted-foreground mb-1">mg/dL</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm lg:col-span-2 animate-fade-up stagger-3">
            <h2 className="text-xl font-serif font-semibold mb-6">Daily Glucose Trend</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={glucoseData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#718096' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#718096' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Line type="monotone" dataKey="value" stroke="#4A7c59" strokeWidth={3} dot={{ r: 4, fill: "#4A7c59", strokeWidth: 2, stroke: "#fff" }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="target" stroke="#E27D60" strokeDasharray="5 5" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm animate-fade-up stagger-4">
            <h2 className="text-xl font-serif font-semibold mb-6">Complication Risks</h2>
            <div className="space-y-4">
              {complications.map((comp) => (
                <div key={comp.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">{comp.name}</span>
                    <span className="text-muted-foreground">{comp.risk}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        comp.level === 'low' ? 'bg-[#4A7c59]' : 
                        comp.level === 'medium' ? 'bg-[#E27D60]' : 
                        'bg-red-500'
                      }`}
                      style={{ width: `${comp.risk}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
