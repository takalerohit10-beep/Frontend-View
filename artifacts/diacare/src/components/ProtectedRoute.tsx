import { Redirect } from "wouter";
import { useAuth, UserRole } from "@/contexts/AuthContext";

interface ProtectedRouteProps {
  children: React.ReactNode;
  role?: UserRole;
}

export function ProtectedRoute({ children, role }: ProtectedRouteProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F9F8F6]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#4A7c59] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-[#4A5568] font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Redirect to="/login" />;
  }

  if (role && (user as { role: UserRole }).role !== role) {
    const redirectPath =
      (user as { role: UserRole }).role === "Patient"
        ? "/patient/dashboard"
        : "/doctor/dashboard";
    return <Redirect to={redirectPath} />;
  }

  return <>{children}</>;
}
