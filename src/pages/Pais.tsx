import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "../lib/supabase";
import { useChildren } from "../contexts/ChildContext";
import { useAuth } from "../contexts/AuthContext";

interface Task {
  id: string;
  name: string;
  category: string;
  points: number;
}

const CATEGORIAS = [
  { value: "casa", label: "Casa" },
  { value: "escola", label: "Escola" },
  { value: "saude", label: "Saúde" },
  { value: "comportamento", label: "Comportamento" },
  { value: "extra", label: "Extra" },
];

export default function Pais() {
  const { activeChild } = useChildren();
  const { signOut } = useAuth();
  const [liberado, setLiberado] = useState(false);
  const [pinDigitado, setPinDigitado] = useState("");
  const [erroPin, setErroPin] = useState<string | null>(null);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState("casa");
  const [pontos, setPontos] = useState(1);

  useEffect(() => {
    if (liberado && activeChild) carregarTarefas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [liberado, activeChild?.id]);

  async function carregarTarefas() {
    if (!activeChild) return;
    const { data } = await supabase
      .from("tasks")
      .select("id, name, category, points")
      .eq("child_id", activeChild.id)
      .order("created_at", { ascending: false });
    setTasks(data ?? []);
  }

  function tentarPin(e: FormEvent) {
    e.preventDefault();
    if (pinDigitado === activeChild?.pin) {
      setLiberado(true);
      setErroPin(null);
    } else {
      setErroPin("PIN incorreto.");
    }
  }

  async function criarTarefa(e: FormEvent) {
    e.preventDefault();
    if (!activeChild || !nome.trim()) return;
    await supabase.from("tasks").insert({
      child_id: activeChild.id,
      name: nome.trim(),
      category: categoria,
      points: pontos,
    });
    setNome("");
    setPontos(1);
    await carregarTarefas();
  }

  async function removerTarefa(id: string) {
    await supabase.from("tasks").delete().eq("id", id);
    await carregarTarefas();
  }

  if (!activeChild) return null;

  if (!liberado) {
    return (
      <div className="px-5 pt-6 min-h-[70vh] flex flex-col items-center justify-center">
        <p className="font-display font-semibold text-lg mb-1">
          Painel dos Pais
        </p>
        <p className="text-sm text-tinta-suave mb-6">Digite o PIN</p>
        <form onSubmit={tentarPin} className="flex flex-col items-center gap-3">
          <input
            inputMode="numeric"
            maxLength={4}
            value={pinDigitado}
            onChange={(e) => setPinDigitado(e.target.value.replace(/\D/g, ""))}
            className="w-32 text-center text-2xl tracking-[0.5em] border border-bruma rounded-lg px-3 py-2 outline-none focus:border-profundo"
          />
          {erroPin && (
            <p className="text-sm text-brasa-texto">{erroPin}</p>
          )}
          <button
            type="submit"
            className="border border-profundo text-profundo rounded-lg px-4 py-2 text-sm"
          >
            Entrar
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="px-5 pt-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-semibold text-xl">Painel dos Pais</h1>
        <button onClick={signOut} className="text-xs text-tinta-suave">
          Sair da conta
        </button>
      </div>

      <p className="text-sm font-medium mb-3">Nova tarefa</p>
      <form onSubmit={criarTarefa} className="flex flex-col gap-3 mb-8">
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Nome da tarefa"
          className="border border-bruma rounded-lg px-3 py-2 text-sm outline-none focus:border-profundo"
        />
        <div className="flex gap-2">
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="flex-1 border border-bruma rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-profundo"
          >
            {CATEGORIAS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
          <input
            type="number"
            min={1}
            value={pontos}
            onChange={(e) => setPontos(Number(e.target.value))}
            className="w-20 border border-bruma rounded-lg px-3 py-2 text-sm outline-none focus:border-profundo"
          />
        </div>
        <button
          type="submit"
          className="bg-profundo text-ceu rounded-lg py-2 text-sm font-medium"
        >
          Adicionar tarefa
        </button>
      </form>

      <p className="text-sm font-medium mb-3">Tarefas cadastradas</p>
      <div className="flex flex-col">
        {tasks.map((t) => (
          <div
            key={t.id}
            className="flex items-center justify-between py-2.5 border-b border-bruma last:border-b-0"
          >
            <span className="text-sm">{t.name}</span>
            <div className="flex items-center gap-3">
              <span className="text-xs text-tinta-suave">+{t.points} pt</span>
              <button
                onClick={() => removerTarefa(t.id)}
                className="text-xs text-brasa-texto"
              >
                Remover
              </button>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-tinta-suave mt-8">
        Loja, convites de profissional, metas por categoria e a Evolução de
        Missão chegam na próxima etapa (Fase 4).
      </p>
    </div>
  );
}
