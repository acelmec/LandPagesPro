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
import Imobiliario from "@/pages/Imobiliario";
import RCProfissional from "@/pages/RCProfissional";
import Consorcio from "@/pages/Consorcio";
import MotosEletricas from "@/pages/MotosEletricas";
import Viagem from "@/pages/Viagem";
import Condominio from "@/pages/Condominio";
import MaquinasEquipamentos from "@/pages/MaquinasEquipamentos";
import Privacidade from "@/pages/Privacidade";
import LGPD from "@/pages/LGPD";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import AffiliateProfile from "@/pages/AffiliateProfile";
import AffiliateProfilePage from "@/pages/AffiliateProfilePage";
import AdminAffiliateManager from "@/pages/AdminAffiliateManager";
import AdminProducerDashboard from "@/pages/AdminProducerDashboard";
import HomeProdurorRural from "@/pages/HomeProdurorRural";
import HomeTransportes from "@/pages/HomeTransportes";
import HomeImobiliario from "@/pages/HomeImobiliario";
import HomeAutomoção from "@/pages/HomeAutomoção";
import Lavoura from "@/pages/Lavoura";
import RCTR_C from "@/pages/RCTR_C";
import RCV from "@/pages/RCV";
import RC_DM from "@/pages/RC_DM";
import Frota from "@/pages/Frota";
import Aluguel from "@/pages/Aluguel";
import Caminhao from "@/pages/Caminhao";
import Moto from "@/pages/Moto";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/sobre" component={Sobre} />
      <Route path="/produtos" component={Produtos} />
      <Route path="/produtos/automovel" component={Automovel} />
      <Route path="/produtos/residencial" component={Residencial} />
      <Route path="/produtos/vida" component={Vida} />
      <Route path="/produtos/motos_eletricas" component={MotosEletricas} />
      <Route path="/produtos/viagem" component={Viagem} />
      <Route path="/produtos/condominio" component={Condominio} />
      <Route path="/produtos/maquinas_equipamentos" component={MaquinasEquipamentos} />
      <Route path="/produtos/imobiliario" component={Imobiliario} />
      <Route path="/produtos/rc-profissional" component={RCProfissional} />
      <Route path="/produtos/consorcio" component={Consorcio} />
      <Route path="/produtos/lavoura" component={Lavoura} />
      <Route path="/produtos/rctr_c" component={RCTR_C} />
      <Route path="/produtos/rcv" component={RCV} />
      <Route path="/produtos/rc_dm" component={RC_DM} />
      <Route path="/produtos/frota" component={Frota} />
      <Route path="/produtos/aluguel" component={Aluguel} />
      <Route path="/produtos/caminhao" component={Caminhao} />
      <Route path="/produtos/moto" component={Moto} />
      <Route path="/contato" component={Contato} />
      <Route path="/privacidade" component={Privacidade} />
      <Route path="/lgpd" component={LGPD} />
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/meu-perfil" component={AffiliateProfile} />
      <Route path="/admin/ativar-paginas" component={AdminAffiliateManager} />
      <Route path="/admin/produtor-dashboard" component={AdminProducerDashboard} />
      {/* Affiliate product pages with tracking */}
      <Route path="/:produtor/produtos/automovel" component={Automovel} />
      <Route path="/:produtor/produtos/residencial" component={Residencial} />
      <Route path="/:produtor/produtos/vida" component={Vida} />
      <Route path="/:produtor/produtos/motos_eletricas" component={MotosEletricas} />
      <Route path="/:produtor/produtos/viagem" component={Viagem} />
      <Route path="/:produtor/produtos/condominio" component={Condominio} />
      <Route path="/:produtor/produtos/maquinas_equipamentos" component={MaquinasEquipamentos} />
      <Route path="/:produtor/produtos/imobiliario" component={Imobiliario} />
      <Route path="/:produtor/produtos/rc-profissional" component={RCProfissional} />
      <Route path="/:produtor/produtos/consorcio" component={Consorcio} />
      <Route path="/:produtor/produtos/lavoura" component={Lavoura} />
      <Route path="/:produtor/produtos/rctr_c" component={RCTR_C} />
      <Route path="/:produtor/produtos/rcv" component={RCV} />
      <Route path="/:produtor/produtos/rc_dm" component={RC_DM} />
      <Route path="/:produtor/produtos/frota" component={Frota} />
      <Route path="/:produtor/produtos/aluguel" component={Aluguel} />
      <Route path="/:produtor/produtos/caminhao" component={Caminhao} />
      <Route path="/:produtor/produtos/moto" component={Moto} />
      {/* Affiliate template home pages */}
      <Route path="/:produtor/home" component={AffiliateProfilePage} />
      <Route path="/:produtor/home/rural" component={HomeProdurorRural} />
      <Route path="/:produtor/home/transportes" component={HomeTransportes} />
      <Route path="/:produtor/home/imobiliario" component={HomeImobiliario} />
      <Route path="/:produtor/home/automocel" component={HomeAutomoção} />
      {/* Affiliate pages */}
      <Route path="/:produtor" component={AffiliateProfilePage} />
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
