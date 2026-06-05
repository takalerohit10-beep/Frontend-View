import { Sidebar } from "@/components/layout/Sidebar";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function HealthDataForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Health data logged", description: "Your metrics have been successfully recorded." });
    }, 1000);
  };

  return (
    <div className="flex h-screen bg-[#F9F8F6] overflow-hidden font-sans">
      <Sidebar role="Patient" />
      <div className="flex-1 overflow-auto p-6 md:p-8">
        <header className="mb-8 animate-fade-up stagger-1">
          <h1 className="text-3xl font-serif font-bold text-foreground">Log Health Data</h1>
          <p className="text-muted-foreground">Keep your health metrics up to date for better AI insights.</p>
        </header>

        <div className="max-w-2xl bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm animate-fade-up stagger-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-700">Blood Glucose (mg/dL)</label>
                <Input type="number" required placeholder="e.g. 110" className="rounded-xl h-11" data-testid="input-glucose" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-700">HbA1c (%)</label>
                <Input type="number" step="0.1" placeholder="e.g. 6.5" className="rounded-xl h-11" data-testid="input-hba1c" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-700">Weight (kg)</label>
                <Input type="number" step="0.1" placeholder="e.g. 70.5" className="rounded-xl h-11" data-testid="input-weight" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-700">Blood Pressure (mmHg)</label>
                <Input type="text" placeholder="e.g. 120/80" className="rounded-xl h-11" data-testid="input-bp" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-700">Heart Rate (bpm)</label>
                <Input type="number" placeholder="e.g. 72" className="rounded-xl h-11" data-testid="input-hr" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-700">Diabetes Type</label>
                <Select defaultValue="type2">
                  <SelectTrigger className="rounded-xl h-11">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="type1">Type 1</SelectItem>
                    <SelectItem value="type2">Type 2</SelectItem>
                    <SelectItem value="gestational">Gestational</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1.5 text-slate-700">Notes (Optional)</label>
              <Textarea placeholder="How are you feeling today?" className="rounded-xl resize-none h-24" data-testid="input-notes" />
            </div>

            <Button type="submit" disabled={loading} className="w-full h-12 bg-[#4A7c59] hover:bg-[#3a6246] rounded-xl text-base" data-testid="button-submit-data">
              {loading ? "Saving..." : "Save Health Data"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
