import { Sidebar } from "@/components/layout/Sidebar";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { insulinPredictions } from "@/lib/mockData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Syringe, AlertCircle, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function InsulinPredictor() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<null | { dose: number, confidence: number }>(null);
  const { toast } = useToast();

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setLoading(false);
      setResult({ dose: 8, confidence: 91 });
      toast({ title: "Analysis complete", description: "AI prediction ready for review." });
    }, 1500);
  };

  return (
    <div className="flex h-screen bg-[#F9F8F6] overflow-hidden font-sans">
      <Sidebar role="Patient" />
      <div className="flex-1 overflow-auto p-6 md:p-8">
        <header className="mb-8 animate-fade-up stagger-1">
          <h1 className="text-3xl font-serif font-bold text-foreground">Insulin Predictor</h1>
          <p className="text-muted-foreground">AI-assisted dose calculations based on your historical data.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm animate-fade-up stagger-2">
            <h2 className="text-xl font-serif font-semibold mb-6 flex items-center gap-2">
              <Syringe className="h-5 w-5 text-[#E27D60]" /> Calculate Dose
            </h2>
            <form onSubmit={handlePredict} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-700">Meal Type</label>
                <Select defaultValue="lunch" required>
                  <SelectTrigger className="rounded-xl h-11">
                    <SelectValue placeholder="Select meal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="breakfast">Breakfast</SelectItem>
                    <SelectItem value="lunch">Lunch</SelectItem>
                    <SelectItem value="dinner">Dinner</SelectItem>
                    <SelectItem value="snack">Snack</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-700">Carbohydrates (g)</label>
                <Input type="number" required placeholder="e.g. 60" className="rounded-xl h-11" data-testid="input-carbs" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-700">Current Blood Glucose (mg/dL)</label>
                <Input type="number" required placeholder="e.g. 125" className="rounded-xl h-11" data-testid="input-current-bg" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-700">Physical Activity Level</label>
                <Select defaultValue="moderate" required>
                  <SelectTrigger className="rounded-xl h-11">
                    <SelectValue placeholder="Select activity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="moderate">Moderate</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <Button type="submit" disabled={loading} className="w-full h-12 bg-[#4A7c59] hover:bg-[#3a6246] rounded-xl mt-4" data-testid="button-predict">
                {loading ? "AI Analyzing..." : "Calculate Recommendation"}
              </Button>
            </form>
          </div>

          <div className="flex flex-col gap-6 animate-fade-up stagger-3">
            {result ? (
              <div className="bg-[#4A7c59]/10 rounded-2xl p-6 md:p-8 border border-[#4A7c59]/20 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Syringe className="h-32 w-32" />
                </div>
                <h2 className="text-xl font-serif font-semibold mb-2 text-[#2c4a35]">AI Recommendation</h2>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-5xl font-serif font-bold text-[#4A7c59]">{result.dose}</span>
                  <span className="text-xl text-[#4A7c59] font-medium">units</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#3a6246] mb-6 font-medium bg-white/50 w-fit px-3 py-1 rounded-full">
                  <CheckCircle2 className="h-4 w-4" />
                  {result.confidence}% Confidence Score
                </div>
                <p className="text-sm text-[#2c4a35] mb-4">
                  Based on your meal (60g carbs) and current glucose (125 mg/dL), factoring in moderate activity. This is expected to keep you within range for the next 4 hours.
                </p>
                <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex gap-3 text-sm text-orange-800">
                  <AlertCircle className="h-5 w-5 shrink-0 text-orange-500" />
                  <p>Always consult your physician before changing your prescribed insulin ratios. This is a clinical support tool, not medical advice.</p>
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 rounded-2xl p-6 md:p-8 border border-slate-200 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
                <Syringe className="h-12 w-12 text-slate-300 mb-4" />
                <p className="text-muted-foreground">Enter your meal details to receive an AI-powered insulin dose recommendation.</p>
              </div>
            )}
            
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex-1">
              <h3 className="font-serif font-semibold mb-4">Recent Predictions</h3>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="font-medium text-slate-500">Meal</TableHead>
                    <TableHead className="font-medium text-slate-500">Carbs</TableHead>
                    <TableHead className="font-medium text-slate-500">Dose</TableHead>
                    <TableHead className="text-right font-medium text-slate-500">Confidence</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {insulinPredictions.map((pred, i) => (
                    <TableRow key={i}>
                      <TableCell>{pred.meal}</TableCell>
                      <TableCell>{pred.carbs}g</TableCell>
                      <TableCell className="font-medium text-[#4A7c59]">{pred.recommended}u</TableCell>
                      <TableCell className="text-right">{pred.confidence}%</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
