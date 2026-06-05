import { Link, useLocation } from "wouter";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import {
  LayoutDashboard,
  Activity,
  Syringe,
  ScanEye,
  HeartPulse,
  MessageSquare,
  LogOut
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface SidebarProps {
  role: UserRole;
}

export function Sidebar({ role }: SidebarProps) {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const patientNav = [
    { label: "Dashboard", href: "/patient/dashboard", icon: LayoutDashboard },
    { label: "Health Data", href: "/patient/health-data", icon: Activity },
    { label: "Insulin Predictor", href: "/patient/insulin-predictor", icon: Syringe },
    { label: "Image Analysis", href: "/patient/image-analysis", icon: ScanEye },
    { label: "Lifestyle", href: "/patient/lifestyle", icon: HeartPulse },
    { label: "Messages", href: "/messages", icon: MessageSquare },
  ];

  const doctorNav = [
    { label: "Dashboard", href: "/doctor/dashboard", icon: LayoutDashboard },
    { label: "Messages", href: "/messages", icon: MessageSquare },
  ];

  const navItems = role === "Patient" ? patientNav : doctorNav;

  return (
    <div className="w-64 h-screen bg-[#F9F8F6] border-r border-[#E2E8F0] flex flex-col flex-shrink-0 sticky top-0">
      <div className="p-6">
        <h1 className="text-2xl font-serif font-bold text-[#4A7c59] flex items-center gap-2 mb-8">
          <Activity className="h-6 w-6" />
          AI DiaCare
        </h1>

        {user && (
          <div className="flex items-center gap-3 mb-8 bg-white p-3 rounded-xl border border-[#E2E8F0] shadow-sm">
            <Avatar>
              <AvatarImage src={user.avatar} />
              <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="overflow-hidden">
              <p className="font-semibold text-sm truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.role}</p>
            </div>
          </div>
        )}

        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href} data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <div
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#4A7c59] text-white shadow-md font-medium"
                      : "text-[#4A5568] hover:bg-white hover:shadow-sm"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6">
        <button
          onClick={logout}
          data-testid="button-logout"
          className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-[#4A5568] hover:bg-white hover:shadow-sm hover:text-red-600 transition-all"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
