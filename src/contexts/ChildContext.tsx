import { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { ReactNode } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "./AuthContext";

export interface Child {
  id: string;
  name: string;
  avatar: string | null;
  pin: string;
  points_mode: "simple" | "advanced";
  points_evolution: number;
  points_saved: number;
  points_usable: number;
  streak: number;
  weekly_goal: number;
}

interface ChildContextValue {
  children: Child[];
  activeChild: Child | null;
  loading: boolean;
  setActiveChildId: (id: string) => void;
  createChild: (name: string, avatar: string, pin: string) => Promise<{ error: string | null }>;
  refresh: () => Promise<void>;
}

const ChildContext = createContext<ChildContextValue | undefined>(undefined);

export function ChildProvider({ children: reactChildren }: { children: ReactNode }) {
  const { session } = useAuth();
  const [childList, setChildList] = useState<Child[]>([]);
  const [activeChildId, setActiveChildId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!session) {
      setChildList([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from("guardians")
      .select("child_id, children(*)")
      .eq("account_id", session.user.id);

    if (!error && data) {
      const list = data
        .map((row: any) => row.children)
        .filter(Boolean) as Child[];
      setChildList(list);
      if (list.length > 0 && !activeChildId) {
        setActiveChildId(list[0].id);
      }
    }
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function createChild(name: string, avatar: string, pin: string) {
    if (!session) return { error: "Sessão inválida." };

    const { data: child, error: childError } = await supabase
      .from("children")
      .insert({ name, avatar, pin })
      .select()
      .single();

    if (childError || !child) {
      return { error: "Não foi possível criar o perfil da criança." };
    }

    const { error: guardianError } = await supabase
      .from("guardians")
      .insert({ account_id: session.user.id, child_id: child.id });

    if (guardianError) {
      return { error: "Criança criada, mas o vínculo falhou. Tente novamente." };
    }

    await refresh();
    setActiveChildId(child.id);
    return { error: null };
  }

  const activeChild = childList.find((c) => c.id === activeChildId) ?? null;

  return (
    <ChildContext.Provider
      value={{
        children: childList,
        activeChild,
        loading,
        setActiveChildId,
        createChild,
        refresh,
      }}
    >
      {reactChildren}
    </ChildContext.Provider>
  );
}

export function useChildren() {
  const ctx = useContext(ChildContext);
  if (!ctx) throw new Error("useChildren precisa estar dentro de ChildProvider");
  return ctx;
}
