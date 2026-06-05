import { lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";

const Login = lazy(() => import("@/pages/Login"));
const Register = lazy(() => import("@/pages/Register"));
const PatientDashboard = lazy(() => import("@/pages/patient/PatientDashboard"));
const HealthDataForm = lazy(() => import("@/pages/patient/HealthDataForm"));
const InsulinPredictor = lazy(() => import("@/pages/patient/InsulinPredictor"));
const ImageAnalysis = lazy(() => import("@/pages/patient/ImageAnalysis"));
const LifestyleRecommendations = lazy(() => import("@/pages/patient/LifestyleRecommendations"));
const DoctorDashboard = lazy(() => import("@/pages/doctor/DoctorDashboard"));
const PatientReview = lazy(() => import("@/pages/doctor/PatientReview"));
const Messages = lazy(() => import("@/pages/Messages"));

const queryClient = new QueryClient();

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#F9F8F6]">
    <div className="w-10 h-10 border-4 border-[#4A7c59] border-t-transparent rounded-full animate-spin" />
  </div>
);

function Router() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />

        <Route path="/patient/dashboard">
          <ProtectedRoute role="Patient">
            <PatientDashboard />
          </ProtectedRoute>
        </Route>
        <Route path="/patient/health-data">
          <ProtectedRoute role="Patient">
            <HealthDataForm />
          </ProtectedRoute>
        </Route>
        <Route path="/patient/insulin-predictor">
          <ProtectedRoute role="Patient">
            <InsulinPredictor />
          </ProtectedRoute>
        </Route>
        <Route path="/patient/image-analysis">
          <ProtectedRoute role="Patient">
            <ImageAnalysis />
          </ProtectedRoute>
        </Route>
        <Route path="/patient/lifestyle">
          <ProtectedRoute role="Patient">
            <LifestyleRecommendations />
          </ProtectedRoute>
        </Route>

        <Route path="/doctor/dashboard">
          <ProtectedRoute role="Doctor">
            <DoctorDashboard />
          </ProtectedRoute>
        </Route>
        <Route path="/doctor/patient/:patientId">
          {(params) => (
            <ProtectedRoute role="Doctor">
              <PatientReview patientId={params.patientId} />
            </ProtectedRoute>
          )}
        </Route>

        <Route path="/messages">
          <ProtectedRoute>
            <Messages />
          </ProtectedRoute>
        </Route>

        <Route path="/">
          <Redirect to="/login" />
        </Route>
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster position="top-right" richColors />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
