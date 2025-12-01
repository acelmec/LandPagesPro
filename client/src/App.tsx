import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/Home";
import Sobre from "@/pages/Sobre";
import Produtos from "@/pages/Produtos";
import Contato from "@/pages/Contato";
import Automovel from "@/pages/Automovel";
import Residencial from "@/pages/Residencial";
import Vida from "@/pages/Vida";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/sobre" component={Sobre} />
      <Route path="/produtos" component={Produtos} />
      <Route path="/produtos/automovel" component={Automovel} />
      <Route path="/produtos/residencial" component={Residencial} />
      <Route path="/produtos/vida" component={Vida} />
      <Route path="/contato" component={Contato} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            <Router />
          </main>
          <Footer />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
