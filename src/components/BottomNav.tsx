import { NavLink } from "react-router-dom";
import { Home, TrendingUp, Trophy, ShoppingBag, Settings } from "lucide-react";

const ITENS = [
  { to: "/", label: "Hoje", icon: Home },
  { to: "/progresso", label: "Progresso", icon: TrendingUp },
  { to: "/categorias", label: "Categorias", icon: Trophy },
  { to: "/loja", label: "Loja", icon: ShoppingBag },
  { to: "/pais", label: "Pais", icon: Settings },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-bruma flex justify-around py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
      {ITENS.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 px-2 py-1 text-xs ${
              isActive ? "text-profundo" : "text-tinta-suave"
            }`
          }
        >
          <Icon size={20} strokeWidth={1.75} />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
