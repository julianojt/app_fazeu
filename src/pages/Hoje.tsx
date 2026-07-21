import { useEffect, useState } from "react";
import { Home, Heart, BookOpen, Smile, Sparkles, Check, Flame } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useChildren } from "../contexts/ChildContext";

interface Task {
  id: string;
  name: string;
  category: string;
  points: number;
}

const ICONES: Record<string, typeof Home> = {
  casa: Home,
  escola: BookOpen,
  saude: Heart,
  comportamento: Smile,
  extra: Sparkles,
};

// Cada categoria de tarefa herda a cor da categoria de evolução que ela
// desenvolve (casa→autonomia, escola→persistência etc. — ver documentação).
// Classes escritas por extenso pro Tailwind conseguir gerar o CSS.
const CORES: Record<string, { fundo: string; texto: string }> = {
  casa: { fundo: "bg-cat-autonomia-fundo", texto: "text-cat-autonomia" },
  escola: { fundo: "bg-cat-persistencia-fundo", texto: "text-cat-persistencia" },
  saude: { fundo: "bg-cat-saude-fundo", texto: "text-cat-saude" },
  comportamento: { fundo: "bg-cat-respeito-fundo", texto: "text-cat-respeito" },
  extra: { fundo: "bg-cat-autorregulacao-fundo", texto: "text-cat-autorregulacao" },
};

function hojeISO() {
  return new Date().toISOString().slice(0, 10);
}

export default function Hoje() {
  const { activeChild, refresh } = useChildren();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [concluidas, setConcluidas] = useState<Set<string>>(new Set());
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    if (!activeChild) return;
    carregarTarefas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeChild?.id]);

  async function carregarTarefas() {
    if (!activeChild) return;
    setCarregando(true);

    const { data: tarefas } = await supabase
      .from("tasks")
      .select("id, name, category, points")
      .eq("child_id", activeChild.id)
      .eq("active", true);

    const { data: feitas } = await supabase
      .from("completed_tasks")
      .select("task_id")
      .eq("child_id", activeChild.id)
      .eq("date", hojeISO());

    setTasks(tarefas ?? []);
    setConcluidas(new Set((feitas ?? []).map((f) => f.task_id)));
    setCarregando(false);
  }

  async function concluir(taskId: string) {
    if (!activeChild) return;
    const { error } = await supabase.rpc("complete_task", {
      p_task_id: taskId,
      p_date: hojeISO(),
    });
    if (!error) {
      setConcluidas((prev) => new Set(prev).add(taskId));
      await refresh();
    }
  }

  if (!activeChild) return null;

  const total = tasks.length;
  const feitas = tasks.filter((t) => concluidas.has(t.id)).length;

  return (
    <div className="px-5 pt-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-marca flex items-center justify-center text-ceu font-display font-semibold text-base">
            {activeChild.avatar ?? activeChild.name.charAt(0)}
          </div>
          <div>
            <p className="font-display font-semibold text-lg leading-tight">
              {activeChild.name}
            </p>
            <p className="text-xs text-tinta-suave">
              {activeChild.streak > 0
                ? `${activeChild.streak} dias seguidos`
                : "Vamos começar hoje"}
            </p>
          </div>
        </div>
        {activeChild.streak > 0 && (
          <div className="border border-bruma rounded-lg px-2.5 py-1 text-xs text-pontos flex items-center gap-1">
            <Flame size={13} /> {activeChild.streak}
          </div>
        )}
      </div>

      <div className="flex border border-bruma rounded-xl overflow-hidden mb-5">
        <div className="flex-1 px-4 py-3 border-r border-bruma">
          <p className="text-xs text-tinta-suave">Evolução</p>
          <p className="font-display font-semibold text-xl">
            {activeChild.points_evolution}
          </p>
        </div>
        <div className="flex-1 px-4 py-3">
          <p className="text-xs text-tinta-suave">Para usar</p>
          <p className="font-display font-semibold text-xl text-pontos">
            {activeChild.points_usable}
          </p>
        </div>
      </div>

      {total > 0 && (
        <div className="mb-6">
          <div className="flex justify-between items-baseline mb-1.5">
            <span className="text-sm text-tinta-suave">Progresso de hoje</span>
            <span className="font-display font-semibold text-sm">
              {feitas} / {total}
            </span>
          </div>
          <div className="h-[3px] bg-bruma rounded-full overflow-hidden">
            <div
              className="h-full bg-marca rounded-full transition-all"
              style={{ width: `${total ? (feitas / total) * 100 : 0}%` }}
            />
          </div>
        </div>
      )}

      <p className="font-display text-xs text-tinta-suave mb-2.5">
        Tarefas de hoje
      </p>

      {carregando ? (
        <p className="text-sm text-tinta-suave">Carregando...</p>
      ) : tasks.length === 0 ? (
        <p className="text-sm text-tinta-suave">
          Nenhuma tarefa cadastrada ainda. Vá em{" "}
          <span className="text-marca">Pais → Tarefas</span> para
          cadastrar.
        </p>
      ) : (
        <div className="flex flex-col">
          {tasks.map((task) => {
            const Icone = ICONES[task.category] ?? Sparkles;
            const cor = CORES[task.category] ?? CORES.extra;
            const feita = concluidas.has(task.id);
            return (
              <div
                key={task.id}
                className="flex items-center gap-3 py-3 border-b border-bruma last:border-b-0"
              >
                <div className={`w-8 h-8 rounded-lg ${cor.fundo} flex items-center justify-center shrink-0`}>
                  {feita ? (
                    <Check size={15} className="text-pontos" />
                  ) : (
                    <Icone size={15} className={cor.texto} strokeWidth={1.75} />
                  )}
                </div>
                <div className="flex-1">
                  <p
                    className={`text-sm ${
                      feita ? "line-through text-tinta-suave" : "text-tinta"
                    }`}
                  >
                    {task.name}
                  </p>
                  <p
                    className={`text-xs ${
                      feita ? "text-pontos" : "text-tinta-suave"
                    }`}
                  >
                    {feita ? `+${task.points} pt ganho` : `+${task.points} pt`}
                  </p>
                </div>
                {!feita && (
                  <button
                    onClick={() => concluir(task.id)}
                    className="border border-marca text-marca rounded-lg px-3 py-1.5 text-sm hover:bg-marca-fundo transition-colors"
                  >
                    Concluir
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
