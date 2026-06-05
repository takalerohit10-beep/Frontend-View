import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("Patient");
  const { register, user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  if (user) {
    setLocation(user.role === "Patient" ? "/patient/dashboard" : "/doctor/dashboard");
    return null;
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = await register(name, email, password, role);
    setLoading(false);
    if (result.success) {
      toast({ title: "Account created", description: "Welcome to AI DiaCare." });
    } else {
      toast({ title: "Registration failed", description: result.error, variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen flex font-sans">
      <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-white">
        <div className="max-w-md w-full mx-auto animate-fade-up stagger-1">
          <div className="flex items-center gap-2 mb-8 text-[#E27D60]">
            <Activity className="h-8 w-8" />
            <h1 className="text-3xl font-serif font-bold">AI DiaCare</h1>
          </div>
          
          <h2 className="text-2xl font-semibold mb-2">Create an account</h2>
          <p className="text-muted-foreground mb-8">Join our platform to manage diabetes with AI.</p>

          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1.5 text-slate-700">Full Name</label>
              <Input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full h-12 px-4 rounded-xl border-slate-200"
                placeholder="John Doe"
                data-testid="input-name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5 text-slate-700">Email Address</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full h-12 px-4 rounded-xl border-slate-200"
                placeholder="you@example.com"
                data-testid="input-email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5 text-slate-700">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full h-12 px-4 rounded-xl border-slate-200"
                placeholder="••••••••"
                data-testid="input-password"
                minLength={6}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-3 text-slate-700">I am a...</label>
              <RadioGroup value={role} onValueChange={(v) => setRole(v as UserRole)} className="flex gap-4">
                <div className="flex items-center space-x-2 border rounded-xl p-3 flex-1 cursor-pointer" onClick={() => setRole("Patient")}>
                  <RadioGroupItem value="Patient" id="role-patient" data-testid="radio-patient" />
                  <Label htmlFor="role-patient" className="cursor-pointer">Patient</Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-xl p-3 flex-1 cursor-pointer" onClick={() => setRole("Doctor")}>
                  <RadioGroupItem value="Doctor" id="role-doctor" data-testid="radio-doctor" />
                  <Label htmlFor="role-doctor" className="cursor-pointer">Doctor</Label>
                </div>
              </RadioGroup>
            </div>
            
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 text-base font-medium bg-[#E27D60] hover:bg-[#c9664c] rounded-xl"
              data-testid="button-submit-register"
            >
              {loading ? "Creating account..." : "Sign Up"}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <Link href="/login" className="text-[#E27D60] font-semibold hover:underline" data-testid="link-login">
              Sign in
            </Link>
          </div>
        </div>
      </div>

      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-[#E27D60] to-[#c9664c] p-12 text-white flex-col justify-between">
        <div className="mt-auto mb-auto max-w-lg mx-auto">
          <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6 leading-tight">
            Take control with clinical precision.
          </h2>
          <p className="text-lg text-orange-50/90 leading-relaxed">
            Whether you're managing your own health or monitoring a panel of patients, AI DiaCare provides the clarity needed for better outcomes.
          </p>
        </div>
      </div>
    </div>
  );
}
