import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Login from "@/pages/login";
import Dashboard from "@/pages/dashboard";
import AdminDashboard from "@/pages/admin";
import AdminLogin from "@/pages/admin-login";
import UpgradePage from "@/pages/upgrade";
import Keamanan from "@/pages/keamanan";
import Tentang from "@/pages/tentang";
import Dokumentasi from "@/pages/dokumentasi";
import Kontak from "@/pages/kontak";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login" component={Login} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/upgrade" component={UpgradePage} />
      <Route path="/keamanan" component={Keamanan} />
      <Route path="/tentang" component={Tentang} />
      <Route path="/dokumentasi" component={Dokumentasi} />
      <Route path="/kontak" component={Kontak} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
