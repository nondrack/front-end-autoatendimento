import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Home } from '../pages/Home';
import { InformarCPF } from '../pages/InformarCPF';
import { Perfil } from '../pages/EfetuarCompra'
import { FormaDePagamento } from '../pages/FormaDePagamento'
import { Navbar } from '../components/Navbar'
import { Pagamento } from '../pages/Pagamento';
import { Finalizar } from '../pages/Finalizar'


function RouteContent() {
  const { pathname } = useLocation();

  return(
    <>
      {pathname !== "/" && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/InformarCPF"  element={<InformarCPF />} />
        <Route path="/EfetuarCompra" element={<Perfil />} />
        <Route path="/FormaDePagamento" element={<FormaDePagamento />} />
        <Route path="/Pagamento" element={<Pagamento />} />
        <Route path="/Finalizar" element={<Finalizar />} />


        <Route path="*" element={<h1>404 - Página não encontrada</h1>} />
      </Routes>
    </>
  )
}

export function AppRoutes() {
  return(
    <BrowserRouter>
      <RouteContent />
    </BrowserRouter>
  )
}