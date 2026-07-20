import { useEffect, useState } from "react";
import { Sprout, Target, Brain, Handshake, Heart } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useChildren } from "../contexts/ChildContext";

const CATEGORIAS = [
  { key: "autonomia", label: "Autonomia", icon: Sprout },
  { key: "foco", label: "Persistência", icon: Target },
  { key: "forca", label: "Auto Regulação", icon: Brain },
  { key: "respeito", label: "Respeito", icon: Handshake },
  { key: "saude", label: "Saúde", icon: Heart },
];

const NIVEIS = [0, 20, 50, 100, 180, 300];

function nivelDe(xp: number) {
  let nivel = 0;
  for (let i = 0; i < NIVEIS.length; i++) {
    if (xp >= NIVEIS[i]) nivel = i;
  }
  return nivel;
}

export default function Categorias() {
  const { activeChild } = useChildren();
  const [xpPorCategoria, setXpPorCategoria] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!activeChild) return;
    supabase
      .from("category_progress")
      .select("quality_key, xp")
      .eq("child_id", activeChild.id)
      .then(({ data }) => {
        const mapa: Record<string, number> = {};
        (data ?? []).forEach((row) => (mapa[row.quality_key] = row.xp));
        setXpPorCategoria(mapa);
      });
  }, [activeChild?.id]);

  return (
    <div className="px-5 pt-6">
      <h1 className="font-display font-semibold text-xl mb-1">Categorias</h1>
      <p className="text-sm text-tinta-suave mb-6">O que está se desenvolvendo</p>

      <div className="flex flex-col gap-3">
        {CATEGORIAS.map(({ key, label, icon: Icon }) => {
          const xp = xpPorCategoria[key] ?? 0;
          const nivel = nivelDe(xp);
          const proximo = NIVEIS[nivel + 1];
          const progresso = proximo
            ? ((xp - NIVEIS[nivel]) / (proximo - NIVEIS[nivel])) * 100
            : 100;
          return (
            <div key={key} className="border border-bruma rounded-xl p-4">
              <div className="flex items-center gap-2.5 mb-2">
                <Icon size={18} className="text-profundo" strokeWidth={1.75} />
                <span className="text-sm font-medium flex-1">{label}</span>
                <span className="text-xs text-tinta-suave">Nível {nivel}</span>
              </div>
              <div className="h-[3px] bg-bruma rounded-full overflow-hidden">
                <div
                  className="h-full bg-profundo rounded-full"
                  style={{ width: `${Math.min(progresso, 100)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-tinta-suave mt-6">
        Metas por categoria e recompensas por nível chegam na próxima etapa
        (Fase 4).
      </p>
    </div>
  );
}
