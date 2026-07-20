import { Routes, Route } from "react-router-dom";
import { ChildProvider } from "./contexts/ChildContext";
import RotaProtegida from "./components/RotaProtegida";
import AppLayout from "./layouts/AppLayout";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Onboarding from "./pages/Onboarding";
import Hoje from "./pages/Hoje";
import Progresso from "./pages/Progresso";
import Categorias from "./pages/Categorias";
import Loja from "./pages/Loja";
import Pais from "./pages/Pais";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />

      <Route
        path="/*"
        element={
          <RotaProtegida>
            <ChildProvider>
              <Routes>
                <Route path="onboarding" element={<Onboarding />} />
                <Route element={<AppLayout />}>
                  <Route index element={<Hoje />} />
                  <Route path="progresso" element={<Progresso />} />
                  <Route path="categorias" element={<Categorias />} />
                  <Route path="loja" element={<Loja />} />
                  <Route path="pais" element={<Pais />} />
                </Route>
              </Routes>
            </ChildProvider>
          </RotaProtegida>
        }
      />
    </Routes>
  );
}
