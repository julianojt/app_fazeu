import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useChildren } from "../contexts/ChildContext";

interface Item {
  id: string;
  name: string;
  cost: number;
  tier: "livre" | "especial";
}

export default function Loja() {
  const { activeChild } = useChildren();
  const [itens, setItens] = useState<Item[]>([]);

  useEffect(() => {
    if (!activeChild) return;
    supabase
      .from("store_items")
      .select("id, name, cost, tier")
      .eq("child_id", activeChild.id)
      .eq("active", true)
      .then(({ data }) => setItens(data ?? []));
  }, [activeChild?.id]);

  return (
    <div className="px-5 pt-6">
      <h1 className="font-display font-semibold text-xl mb-1">Loja</h1>
      <p className="text-sm text-tinta-suave mb-6">
        Saldo para usar:{" "}
        <span className="text-brasa-texto font-medium">
          {activeChild?.points_usable ?? 0} pts
        </span>
      </p>

      {itens.length === 0 ? (
        <p className="text-sm text-tinta-suave">
          Nenhum item cadastrado ainda. Cadastre em{" "}
          <span className="text-profundo">Pais → Loja</span>.
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {itens.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border border-bruma rounded-xl px-4 py-3"
            >
              <div>
                <p className="text-sm">{item.name}</p>
                {item.tier === "especial" && (
                  <p className="text-xs text-tinta-suave">
                    Libera a cada 15 dias
                  </p>
                )}
              </div>
              <span className="font-display font-semibold text-sm">
                {item.cost} pts
              </span>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-tinta-suave mt-6">
        Pedido de resgate e aprovação chegam na próxima etapa (Fase 4).
      </p>
    </div>
  );
}
