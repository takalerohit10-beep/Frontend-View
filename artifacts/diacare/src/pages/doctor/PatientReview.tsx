import { Sidebar } from "@/components/layout/Sidebar";
import { Link } from "wouter";
import { patientList, glucoseData, hba1cTrend, complications } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MessageSquare, Calendar as CalendarIcon, BrainCircuit } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis as BarXAxis, YAxis as BarYAxis } from "recharts";

export default function PatientReview({ patientId }: { patientId: string }) {
  const patient = patientList.find((p) => p.id === patientId);

  if (!patient) {
    return (
      <div className="flex h-screen bg-[#F9F8F6] items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-serif font-bold mb-2">Patient Not Found</h2>
          <Link href="/doctor/dashboard">
            <Button>Back to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#F9F8F6] overflow-hidden font-sans">
      <Sidebar role="Doctor" />
      <div className="flex-1 overflow-auto p-6 md:p-8">
        <Link href="/doctor/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-6 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>

        <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm mb-8 animate-fade-up stagger-1 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-5">
            <Avatar className="h-20 w-20 border-4 border-slate-50">
              <AvatarImage src={patient.avatar} />
              <AvatarFallback>{patient.name.slice(0,2)}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-serif font-bold text-slate-800">{patient.name}</h1>
              <div className="flex gap-4 mt-2 text-sm text-slate-600">
                <span>{patient.age} yrs</span>
                <span>•</span>
                <span className="font-medium">{patient.diabetesType}</span>
                <span>•</span>
                <span>Last visit: {patient.lastVisit}</span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-3 w-full md:w-auto">
            <Button variant="outline" className="rounded-xl flex-1 md:flex-auto">
              <MessageSquare className="h-4 w-4 mr-2" /> Message
            </Button>
            <Button className="rounded-xl bg-[#4A7c59] hover:bg-[#3a6246] flex-1 md:flex-auto">
              <CalendarIcon className="h-4 w-4 mr-2" /> Schedule
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-fade-up stagger-2">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex justify-between items-center">
            <div>
              <p className="text-sm text-slate-500 font-medium">Risk Score</p>
              <p className="text-3xl font-serif font-bold mt-1">{patient.riskScore}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-bold uppercase ${
                patient.riskLevel === 'low' ? 'risk-low' :
                patient.riskLevel === 'medium' ? 'risk-medium' :
                patient.riskLevel === 'high' ? 'risk-high' : 'risk-critical'
              }`}>
              {patient.riskLevel}
            </span>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex justify-between items-center">
            <div>
              <p className="text-sm text-slate-500 font-medium">Current HbA1c</p>
              <p className="text-3xl font-serif font-bold mt-1">{patient.hba1c}%</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex justify-between items-center">
            <div>
              <p className="text-sm text-slate-500 font-medium">Alerts (7d)</p>
              <p className="text-3xl font-serif font-bold mt-1 text-red-600">{patient.alerts}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8 animate-fade-up stagger-3">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h2 className="text-lg font-serif font-semibold mb-6">Glucose Trend (Last 24h)</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={glucoseData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                  <Line type="monotone" dataKey="value" stroke="#4A7c59" strokeWidth={3} dot={false} />
                  <Line type="monotone" dataKey="target" stroke="#E27D60" strokeDasharray="5 5" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h2 className="text-lg font-serif font-semibold mb-6">HbA1c History</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hba1cTrend} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <BarXAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                  <BarYAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} domain={[5, 10]} />
                  <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                  <Bar dataKey="value" fill="#E27D60" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-up stagger-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm lg:col-span-1">
            <h2 className="text-lg font-serif font-semibold mb-6">Complication Risks</h2>
            <div className="space-y-5">
              {complications.map((comp) => (
                <div key={comp.name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-slate-700">{comp.name}</span>
                    <span className="font-bold">{comp.risk}%</span>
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

          <div className="bg-[#4A7c59]/5 rounded-2xl p-6 border border-[#4A7c59]/20 shadow-sm lg:col-span-2 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 opacity-5 pointer-events-none">
              <BrainCircuit className="h-48 w-48 text-[#4A7c59]" />
            </div>
            <h2 className="text-xl font-serif font-semibold mb-4 text-[#2c4a35] flex items-center gap-2">
              <BrainCircuit className="h-6 w-6 text-[#4A7c59]" /> AI Clinical Insights
            </h2>
            <div className="space-y-4 relative z-10">
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-white">
                <h4 className="font-semibold text-slate-800 mb-1">Medication Adherence</h4>
                <p className="text-sm text-slate-600">Patient shows signs of basal insulin resistance or missed doses in the evening. Consider adjusting evening basal ratio by +10%.</p>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-white">
                <h4 className="font-semibold text-slate-800 mb-1">Retinopathy Risk Elevated</h4>
                <p className="text-sm text-slate-600">Based on recent glucose variability and age, patient has a 65% probability of developing mild NPDR within 12 months. Ensure annual eye exam is scheduled.</p>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-white">
                <h4 className="font-semibold text-slate-800 mb-1">Lifestyle Pattern</h4>
                <p className="text-sm text-slate-600">Data indicates significant glucose spikes post-lunch on weekdays. Recommend reviewing lunch carb ratios or suggesting a 15-minute post-meal walk.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
