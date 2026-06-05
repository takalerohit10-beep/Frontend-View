import { Sidebar } from "@/components/layout/Sidebar";
import { patientList } from "@/lib/mockData";
import { Link } from "wouter";
import { Users, AlertTriangle, Calendar, Bell } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from "recharts";

export default function DoctorDashboard() {
  const riskData = [
    { name: "Low Risk", value: 2, color: "#4A7c59" },
    { name: "Medium Risk", value: 1, color: "#E27D60" },
    { name: "High Risk", value: 1, color: "#F97316" },
    { name: "Critical", value: 1, color: "#EF4444" },
  ];

  return (
    <div className="flex h-screen bg-[#F9F8F6] overflow-hidden font-sans">
      <Sidebar role="Doctor" />
      <div className="flex-1 overflow-auto p-6 md:p-8">
        <header className="mb-8 animate-fade-up stagger-1">
          <h1 className="text-3xl font-serif font-bold text-foreground">Doctor Dashboard</h1>
          <p className="text-muted-foreground">Patient panel overview and alerts.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-fade-up stagger-2">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Patients</p>
              <p className="text-2xl font-bold text-slate-800">5</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-600">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">High Risk</p>
              <p className="text-2xl font-bold text-slate-800">2</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#4A7c59]/10 flex items-center justify-center text-[#4A7c59]">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Appts Today</p>
              <p className="text-2xl font-bold text-slate-800">3</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
              <Bell className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Alerts</p>
              <p className="text-2xl font-bold text-slate-800">9</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 animate-fade-up stagger-3">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h2 className="text-xl font-serif font-semibold">Patient Panel</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-4">Patient</th>
                      <th className="px-6 py-4">Type</th>
                      <th className="px-6 py-4">HbA1c</th>
                      <th className="px-6 py-4">Risk Score</th>
                      <th className="px-6 py-4">Alerts</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {patientList.map((patient, idx) => (
                      <tr key={patient.id} className={`hover:bg-slate-50 transition-colors animate-fade-up stagger-${(idx % 5) + 3}`}>
                        <td className="px-6 py-4 flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarImage src={patient.avatar} />
                            <AvatarFallback>{patient.name.slice(0,2)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-slate-800">{patient.name}</p>
                            <p className="text-xs text-slate-500">Age: {patient.age}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-600">{patient.diabetesType}</td>
                        <td className="px-6 py-4 font-medium">{patient.hba1c}%</td>
                        <td className="px-6 py-4">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                            patient.riskLevel === 'low' ? 'risk-low' :
                            patient.riskLevel === 'medium' ? 'risk-medium' :
                            patient.riskLevel === 'high' ? 'risk-high' : 'risk-critical'
                          }`}>
                            {patient.riskScore} / 100
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {patient.alerts > 0 ? (
                            <span className="flex items-center gap-1 text-red-600 font-semibold bg-red-50 px-2 py-1 rounded-lg w-fit">
                              <AlertTriangle className="h-3 w-3" /> {patient.alerts}
                            </span>
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Link href={`/doctor/patient/${patient.id}`} className="text-[#4A7c59] font-semibold hover:underline text-sm" data-testid={`link-review-${patient.id}`}>
                            Review
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8 animate-fade-up stagger-4">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <h2 className="text-lg font-serif font-semibold mb-4">Risk Distribution</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={riskData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {riskData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {riskData.map((entry) => (
                  <div key={entry.name} className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></div>
                    <span className="text-slate-600">{entry.name} ({entry.value})</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex-1">
              <h2 className="text-lg font-serif font-semibold mb-4">Recent Alerts</h2>
              <div className="space-y-4">
                <div className="flex gap-3 pb-4 border-b border-slate-100">
                  <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0"></div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">James Kim: Critical Glucose</p>
                    <p className="text-xs text-slate-500">Readings &gt; 250 mg/dL for 3 consecutive hours.</p>
                  </div>
                </div>
                <div className="flex gap-3 pb-4 border-b border-slate-100">
                  <div className="w-2 h-2 rounded-full bg-orange-500 mt-1.5 shrink-0"></div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">Marcus Williams: Missed Dose</p>
                    <p className="text-xs text-slate-500">Reported missed basal insulin yesterday.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">Sarah Johnson: New Scan</p>
                    <p className="text-xs text-slate-500">Uploaded retinal image for review.</p>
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
