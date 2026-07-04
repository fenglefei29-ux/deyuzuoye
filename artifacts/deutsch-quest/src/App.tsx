import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Placement from "@/pages/placement";
import Character from "@/pages/character";
import Hub from "@/pages/hub";
import Schnell from "@/pages/schnell";
import Ewig from "@/pages/ewig";
import Formen from "@/pages/formen";
import Lesen from "@/pages/lesen";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/placement" component={Placement} />
      <Route path="/character" component={Character} />
      <Route path="/reise" component={Hub} />
      <Route path="/schnell" component={Schnell} />
      <Route path="/ewig" component={Ewig} />
      <Route path="/formen" component={Formen} />
      <Route path="/lesen" component={Lesen} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
