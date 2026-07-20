import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErro(null);
    setCarregando(true);
    const { error } = await signIn(email, password);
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
          Fazeu
        </h1>
        <p className="text-sm text-tinta-suave mb-8">
          Entre para continuar acompanhando a rotina.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-sm text-tinta-suave block mb-1" htmlFor="email">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nome@exemplo.com"
              className="w-full border border-bruma rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-profundo"
            />
          </div>
          <div>
            <label className="text-sm text-tinta-suave block mb-1" htmlFor="password">
              Senha
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border border-bruma rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-profundo"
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
            className="mt-2 border border-profundo text-profundo rounded-lg py-2 text-sm font-medium hover:bg-profundo-fundo transition-colors disabled:opacity-60"
          >
            {carregando ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className="text-sm text-tinta-suave mt-6 text-center">
          Ainda não tem conta?{" "}
          <Link to="/cadastro" className="text-profundo">
            Criar conta
          </Link>
        </p>
      </div>
    </div>
  );
}
