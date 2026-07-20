import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useChildren } from "../contexts/ChildContext";

const AVATARES = ["🚀", "🦁", "🌈", "⚡", "🐉", "🎯", "🌟", "🦊"];

export default function Onboarding() {
  const { createChild } = useChildren();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState(AVATARES[0]);
  const [pin, setPin] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (pin.length !== 4) {
      setErro("O PIN precisa ter 4 dígitos.");
      return;
    }
    setErro(null);
    setCarregando(true);
    const { error } = await createChild(name, avatar, pin);
    setCarregando(false);
    if (error) {
      setErro(error);
      return;
    }
    navigate("/");
  }

  return (
    <div className="min-h-screen bg-ceu flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <h1 className="font-display font-semibold text-2xl text-tinta mb-1">
          Vamos começar
        </h1>
        <p className="text-sm text-tinta-suave mb-8">
          Conte um pouco sobre quem vai usar o Fazeu.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="text-sm text-tinta-suave block mb-1" htmlFor="name">
              Nome da criança
            </label>
            <input
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Vicente"
              className="w-full border border-bruma rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-profundo"
            />
          </div>

          <div>
            <span className="text-sm text-tinta-suave block mb-2">Avatar</span>
            <div className="flex flex-wrap gap-2">
              {AVATARES.map((a) => (
                <button
                  type="button"
                  key={a}
                  onClick={() => setAvatar(a)}
                  className={`w-11 h-11 rounded-full flex items-center justify-center text-lg border ${
                    avatar === a
                      ? "border-profundo bg-profundo-fundo"
                      : "border-bruma"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm text-tinta-suave block mb-1" htmlFor="pin">
              PIN do painel dos pais (4 dígitos)
            </label>
            <input
              id="pin"
              inputMode="numeric"
              maxLength={4}
              required
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
              placeholder="0000"
              className="w-full border border-bruma rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-profundo tracking-widest"
            />
          </div>

          {erro && (
            <p className="text-sm text-brasa-texto bg-brasa-fundo rounded-lg px-3 py-2">
              {erro}
            </p>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="bg-profundo text-ceu rounded-lg py-2 text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {carregando ? "Criando..." : "Começar"}
          </button>
        </form>
      </div>
    </div>
  );
}
