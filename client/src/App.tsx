import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ManageUsers from "./pages/ManageUsers";
import CommitteeHours from "./pages/CommitteeHours";
import OfficerProfile from "./pages/OfficerProfile";
import DutyReceipt from "./pages/DutyReceipt";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/admin-login"} component={AdminLogin} />
      <Route path={"/admin-dashboard"} component={AdminDashboard} />
      <Route path={"/manage-users"} component={ManageUsers} />
      <Route path={"/committee-hours"} component={CommitteeHours} />
      <Route path={"/profile/:studentNumber"} component={OfficerProfile} />
      <Route path={"/receipt/:logId"} component={DutyReceipt} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
