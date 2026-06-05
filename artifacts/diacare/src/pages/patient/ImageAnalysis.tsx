import { Sidebar } from "@/components/layout/Sidebar";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScanEye, UploadCloud, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ImageAnalysis() {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<boolean>(false);
  const { toast } = useToast();

  const handleAnalyze = () => {
    if (!file) return;
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setResult(true);
      toast({ title: "Analysis complete", description: "Retinal scan processed successfully." });
    }, 2000);
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="flex h-screen bg-[#F9F8F6] overflow-hidden font-sans">
      <Sidebar role="Patient" />
      <div className="flex-1 overflow-auto p-6 md:p-8">
        <header className="mb-8 animate-fade-up stagger-1">
          <h1 className="text-3xl font-serif font-bold text-foreground">Retinal Image Analysis</h1>
          <p className="text-muted-foreground">Early detection of Diabetic Retinopathy using AI.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="animate-fade-up stagger-2">
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm h-full flex flex-col">
              <h2 className="text-xl font-serif font-semibold mb-6 flex items-center gap-2">
                <UploadCloud className="h-5 w-5 text-[#4A7c59]" /> Upload Scan
              </h2>
              
              <div 
                className="flex-1 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center p-8 text-center bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleFileDrop}
                onClick={() => {
                  const input = document.createElement("input");
                  input.type = "file";
                  input.accept = "image/*";
                  input.onchange = (e) => {
                    const files = (e.target as HTMLInputElement).files;
                    if (files && files[0]) setFile(files[0]);
                  };
                  input.click();
                }}
              >
                {file ? (
                  <div className="w-full relative rounded-lg overflow-hidden h-64 bg-black flex items-center justify-center">
                    <img 
                      src={URL.createObjectURL(file)} 
                      alt="Uploaded scan" 
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                ) : (
                  <>
                    <ScanEye className="h-16 w-16 text-slate-300 mb-4" />
                    <p className="font-medium text-slate-700 mb-1">Drag and drop your scan here</p>
                    <p className="text-sm text-slate-500 mb-6">or click to browse from your device</p>
                    <div className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 shadow-sm">
                      Select Image
                    </div>
                  </>
                )}
              </div>

              <div className="mt-6 flex gap-4">
                <Button 
                  variant="outline" 
                  className="flex-1 h-12 rounded-xl"
                  onClick={() => {
                    fetch("https://images.unsplash.com/photo-1622806594532-6c0cd8a8437a?crop=entropy&cs=srgb&fm=jpg&w=800&q=80")
                      .then(res => res.blob())
                      .then(blob => setFile(new File([blob], "sample-scan.jpg", { type: "image/jpeg" })));
                  }}
                  data-testid="button-load-sample"
                >
                  Load Sample
                </Button>
                <Button 
                  disabled={!file || analyzing} 
                  className="flex-1 h-12 bg-[#4A7c59] hover:bg-[#3a6246] rounded-xl"
                  onClick={handleAnalyze}
                  data-testid="button-analyze"
                >
                  {analyzing ? "Analyzing..." : "Analyze Image"}
                </Button>
              </div>
            </div>
          </div>

          <div className="animate-fade-up stagger-3">
            {result ? (
              <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-xl font-serif font-semibold">Analysis Results</h2>
                  <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase">
                    Grade 2 (Moderate)
                  </span>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Key Findings</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-700">Microaneurysms detected in macula region</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-700">Mild hard exudates present</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-700">No significant macular edema</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Recommendation</h3>
                    <p className="text-sm text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-100">
                      Findings are consistent with Moderate Non-Proliferative Diabetic Retinopathy (NPDR). Schedule a follow-up with your ophthalmologist within the next 3-6 months. Keep HbA1c and blood pressure well-controlled to slow progression.
                    </p>
                  </div>

                  <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex gap-3 text-xs text-orange-800 mt-6">
                    <AlertTriangle className="h-5 w-5 shrink-0 text-orange-500" />
                    <p><strong>Disclaimer:</strong> This is a clinical decision support tool and not a diagnostic device. All findings must be verified by a qualified medical professional.</p>
                  </div>
                </div>
              </div>
            ) : (
               <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center h-full min-h-[400px]">
                 <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mb-6">
                   <ScanEye className="h-10 w-10 text-slate-300" />
                 </div>
                 <h3 className="text-lg font-medium text-slate-700 mb-2">No Image Analyzed</h3>
                 <p className="text-muted-foreground text-sm max-w-sm">Upload a retinal scan and click "Analyze Image" to receive AI-powered screening for Diabetic Retinopathy.</p>
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
