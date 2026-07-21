import { useEffect, useState } from "react";
import { Sprout, Target, Brain, Handshake, Heart } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useChildren } from "../contexts/ChildContext";

// Classes escritas por extenso (não interpoladas) para o Tailwind
// conseguir detectar e gerar o CSS de cada uma em tempo de build.
const CORES = {
  autonomia: { fundo: "bg-cat-autonomia-fundo", texto: "text-cat-autonomia", barra: "bg-cat-autonomia" },
  persistencia: { fundo: "bg-cat-persistencia-fundo", texto: "text-cat-persistencia", barra: "bg-cat-persistencia" },
  autorregulacao: { fundo: "bg-cat-autorregulacao-fundo", texto: "text-cat-autorregulacao", barra: "bg-cat-autorregulacao" },
  respeito: { fundo: "bg-cat-respeito-fundo", texto: "text-cat-respeito", barra: "bg-cat-respeito" },
  saude: { fundo: "bg-cat-saude-fundo", texto: "text-cat-saude", barra: "bg-cat-saude" },
} as const;

const CATEGORIAS = [
  { key: "autonomia", label: "Autonomia", icon: Sprout, cor: "autonomia" },
  { key: "foco", label: "Persistência", icon: Target, cor: "persistencia" },
  { key: "forca", label: "Auto Regulação", icon: Brain, cor: "autorregulacao" },
  { key: "respeito", label: "Respeito", icon: Handshake, cor: "respeito" },
  { key: "saude", label: "Saúde", icon: Heart, cor: "saude" },
] as const;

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
        {CATEGORIAS.map(({ key, label, icon: Icon, cor }) => {
          const xp = xpPorCategoria[key] ?? 0;
          const nivel = nivelDe(xp);
          const proximo = NIVEIS[nivel + 1];
          const progresso = proximo
            ? ((xp - NIVEIS[nivel]) / (proximo - NIVEIS[nivel])) * 100
            : 100;
          const c = CORES[cor];
          return (
            <div key={key} className="border border-bruma rounded-xl p-4">
              <div className="flex items-center gap-2.5 mb-2">
                <div className={`w-8 h-8 rounded-lg ${c.fundo} flex items-center justify-center`}>
                  <Icon size={16} className={c.texto} strokeWidth={1.75} />
                </div>
                <span className="text-sm font-medium flex-1">{label}</span>
                <span className="text-xs text-tinta-suave">Nível {nivel}</span>
              </div>
              <div className="h-[3px] bg-bruma rounded-full overflow-hidden">
                <div
                  className={`h-full ${c.barra} rounded-full`}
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
