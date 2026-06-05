import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect
  if (user) {
    setLocation(user.role === "Patient" ? "/patient/dashboard" : "/doctor/dashboard");
    return null;
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    if (result.success) {
      toast({ title: "Welcome back!", description: "Successfully logged in." });
      // Navigation is handled by ProtectedRoute once user is set, or we can force it
    } else {
      toast({ title: "Login failed", description: result.error, variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen flex font-sans">
      <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-white">
        <div className="max-w-md w-full mx-auto animate-fade-up stagger-1">
          <div className="flex items-center gap-2 mb-8 text-[#4A7c59]">
            <Activity className="h-8 w-8" />
            <h1 className="text-3xl font-serif font-bold">AI DiaCare</h1>
          </div>
          
          <h2 className="text-2xl font-semibold mb-2">Welcome back</h2>
          <p className="text-muted-foreground mb-8">Sign in to your account to continue.</p>

          <form onSubmit={handleLogin} className="space-y-5">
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
              />
            </div>
            
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 text-base font-medium bg-[#4A7c59] hover:bg-[#3a6246] rounded-xl"
              data-testid="button-submit-login"
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-muted-foreground">Don't have an account? </span>
            <Link href="/register" className="text-[#4A7c59] font-semibold hover:underline" data-testid="link-register">
              Create one
            </Link>
          </div>

          <div className="mt-12 p-4 bg-slate-50 rounded-xl text-xs text-slate-500 border border-slate-100">
            <p className="font-semibold mb-1 text-slate-700">Test Credentials:</p>
            <p>Patient: patient@diacare.com / patient123</p>
            <p>Doctor: doctor@diacare.com / doctor123</p>
          </div>
        </div>
      </div>

      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-[#4A7c59] to-[#2c4a35] p-12 text-white flex-col justify-between">
        <div className="mt-auto mb-auto max-w-lg mx-auto">
          <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6 leading-tight">
            Predictive care for a healthier tomorrow.
          </h2>
          <p className="text-lg text-green-100/90 leading-relaxed">
            AI DiaCare empowers patients and physicians with real-time insights, early risk detection, and personalized lifestyle recommendations.
          </p>
        </div>
      </div>
    </div>
  );
}
