import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useChildren } from "../contexts/ChildContext";

interface DiaProgresso {
  date: string;
  tasks_total: number;
  tasks_completed: number;
  points_earned: number;
}

export default function Progresso() {
  const { activeChild } = useChildren();
  const [dias, setDias] = useState<DiaProgresso[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    if (!activeChild) return;
    supabase
      .from("daily_progress")
      .select("date, tasks_total, tasks_completed, points_earned")
      .eq("child_id", activeChild.id)
      .order("date", { ascending: false })
      .limit(7)
      .then(({ data }) => {
        setDias(data ?? []);
        setCarregando(false);
      });
  }, [activeChild?.id]);

  return (
    <div className="px-5 pt-6">
      <h1 className="font-display font-semibold text-xl mb-1">Progresso</h1>
      <p className="text-sm text-tinta-suave mb-6">Últimos 7 dias</p>

      {carregando ? (
        <p className="text-sm text-tinta-suave">Carregando...</p>
      ) : dias.length === 0 ? (
        <p className="text-sm text-tinta-suave">
          Ainda não há histórico. Ele aparece aqui conforme as tarefas forem
          concluídas.
        </p>
      ) : (
        <div className="flex flex-col">
          {dias.map((dia) => (
            <div
              key={dia.date}
              className="flex items-center justify-between py-3 border-b border-bruma last:border-b-0"
            >
              <span className="text-sm">
                {new Date(dia.date + "T00:00:00").toLocaleDateString("pt-BR", {
                  weekday: "short",
                  day: "2-digit",
                  month: "2-digit",
                })}
              </span>
              <span className="text-sm text-tinta-suave">
                {dia.tasks_completed}/{dia.tasks_total} tarefas
              </span>
              <span className="font-display font-semibold text-sm text-brasa-texto">
                +{dia.points_earned} pts
              </span>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-tinta-suave mt-6">
        Gráfico comparativo chega na próxima etapa (Fase 4).
      </p>
    </div>
  );
}
