import { Outlet, Navigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import { useChildren } from "../contexts/ChildContext";

export default function AppLayout() {
  const { loading, activeChild } = useChildren();

  if (loading) {
    return (
      <div className="min-h-screen bg-ceu flex items-center justify-center">
        <p className="text-sm text-tinta-suave">Carregando...</p>
      </div>
    );
  }

  if (!activeChild) {
    return <Navigate to="/onboarding" replace />;
  }

  return (
    <div className="min-h-screen bg-ceu pb-20">
      <Outlet />
      <BottomNav />
    </div>
  );
}
