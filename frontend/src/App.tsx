import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import PackageUpgrade from "./pages/PackageUpgrade";
import ActivationHistory from "./pages/ActivationHistory";
import AddFund from "./pages/AddFund";
import FundReport from "./pages/FundReport";
import Withdrawal from "./pages/Withdrawal";
import WithdrawalReport from "./pages/WithdrawalReport";
import LevelIncome from "./pages/LevelIncome";
import ReferralIncome from "./pages/ReferralIncome";
import RewardIncome from "./pages/RewardIncome";
import ROIIncome from "./pages/ROIIncome";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

const queryClient = new QueryClient();

function PublicRoute({ children }: { children: JSX.Element }) {
  const user = localStorage.getItem("user");
  return !user ? children : <Navigate to="/" replace />;
}

function PrivateRoute({ children }: { children: JSX.Element }) {
  const user = localStorage.getItem("user");
  return user ? children : <Navigate to="/signup" replace />;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Index />
              </PrivateRoute>
            }
          />
          <Route
            path="/activation"
            element={
              <PrivateRoute>
                <Index />
              </PrivateRoute>
            }
          />
          <Route
            path="/activation/id-activation"
            element={
              <PrivateRoute>
                <Index />
              </PrivateRoute>
            }
          />
          <Route
            path="/activation/package-upgrade"
            element={
              <PrivateRoute>
                <PackageUpgrade />
              </PrivateRoute>
            }
          />
          <Route
            path="/activation/history"
            element={
              <PrivateRoute>
                <ActivationHistory />
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
          <Route
            path="/genealogy"
            element={
              <PrivateRoute>
                <Index />
              </PrivateRoute>
            }
          />
          <Route
            path="/fund-management"
            element={
              <PrivateRoute>
                <Index />
              </PrivateRoute>
            }
          />
          <Route
            path="/fund-management/add-fund"
            element={
              <PrivateRoute>
                <AddFund />
              </PrivateRoute>
            }
          />
          <Route
            path="/fund-management/report"
            element={
              <PrivateRoute>
                <FundReport />
              </PrivateRoute>
            }
          />
          <Route
            path="/earning-report"
            element={
              <PrivateRoute>
                <Index />
              </PrivateRoute>
            }
          />
          <Route
            path="/earning-report/level-income"
            element={
              <PrivateRoute>
                <LevelIncome />
              </PrivateRoute>
            }
          />
          <Route
            path="/earning-report/referral-income"
            element={
              <PrivateRoute>
                <ReferralIncome />
              </PrivateRoute>
            }
          />
          <Route
            path="/earning-report/reward-income"
            element={
              <PrivateRoute>
                <RewardIncome />
              </PrivateRoute>
            }
          />
          <Route
            path="/earning-report/roi-income"
            element={
              <PrivateRoute>
                <ROIIncome />
              </PrivateRoute>
            }
          />
          <Route
            path="/wallet"
            element={
              <PrivateRoute>
                <Index />
              </PrivateRoute>
            }
          />
          <Route
            path="/wallet/withdrawal"
            element={
              <PrivateRoute>
                <Withdrawal />
              </PrivateRoute>
            }
          />
          <Route
            path="/wallet/withdrawal-report"
            element={
              <PrivateRoute>
                <WithdrawalReport />
              </PrivateRoute>
            }
          />
          <Route
            path="/task"
            element={
              <PrivateRoute>
                <Index />
              </PrivateRoute>
            }
          />
          <Route path="/logout" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<Navigate to="/signup" replace />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
