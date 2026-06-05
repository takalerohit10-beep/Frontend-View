import { createContext, useContext, useState, useEffect } from "react";

export type UserRole = "Patient" | "Doctor";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null | false;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_USERS: User[] = [
  {
    id: "patient-1",
    name: "Sarah Johnson",
    email: "patient@diacare.com",
    role: "Patient",
    avatar: "https://images.unsplash.com/photo-1484863137850-59afcfe05386?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHxwYXRpZW50JTIwc21pbGluZyUyMHBvcnRyYWl0fGVufDB8fHx8MTc4MDU4NDA1MHww&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "doctor-1",
    name: "Dr. Michael Chen",
    email: "doctor@diacare.com",
    role: "Doctor",
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwwfHx8fDE3ODA1ODQwNDl8MA&ixlib=rb-4.1.0&q=85",
  },
];

const MOCK_PASSWORDS: Record<string, string> = {
  "patient@diacare.com": "patient123",
  "doctor@diacare.com": "doctor123",
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null | false>(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("diacare_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        setUser(null);
      }
    } else {
      setUser(null);
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 600));
    const found = MOCK_USERS.find((u) => u.email === email);
    if (!found || MOCK_PASSWORDS[email] !== password) {
      return { success: false, error: "Invalid email or password" };
    }
    setUser(found);
    localStorage.setItem("diacare_user", JSON.stringify(found));
    return { success: true };
  };

  const register = async (name: string, email: string, password: string, role: UserRole) => {
    await new Promise((r) => setTimeout(r, 800));
    if (MOCK_USERS.find((u) => u.email === email)) {
      return { success: false, error: "Email already registered" };
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      role,
      avatar:
        role === "Patient"
          ? "https://images.unsplash.com/photo-1484863137850-59afcfe05386?crop=entropy&cs=srgb&fm=jpg&w=200&q=80"
          : "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=srgb&fm=jpg&w=200&q=80",
    };
    setUser(newUser);
    localStorage.setItem("diacare_user", JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("diacare_user");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
