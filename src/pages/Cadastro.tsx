import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Cadastro() {
  const { signUp } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErro(null);
    setCarregando(true);
    const { error } = await signUp(email, password);
    setCarregando(false);
    if (error) {
      setErro(error);
      return;
    }
    setEnviado(true);
  }

  if (enviado) {
    return (
      <div className="min-h-screen bg-ceu flex items-center justify-center px-6">
        <div className="w-full max-w-sm text-center">
          <h1 className="font-display font-semibold text-2xl text-tinta mb-3">
            Confirme seu e-mail
          </h1>
          <p className="text-sm text-tinta-suave mb-6">
            Enviamos um link de confirmação pra {email}. Depois de confirmar,
            você já pode entrar.
          </p>
          <Link to="/login" className="text-profundo text-sm">
            Voltar para o login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ceu flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <h1 className="font-display font-semibold text-2xl text-tinta mb-1">
          Criar conta
        </h1>
        <p className="text-sm text-tinta-suave mb-8">
          Sua conta de responsável no Fazeu.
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
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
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
            className="mt-2 bg-profundo text-ceu rounded-lg py-2 text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {carregando ? "Criando..." : "Criar conta"}
          </button>
        </form>

        <p className="text-sm text-tinta-suave mt-6 text-center">
          Já tem conta?{" "}
          <Link to="/login" className="text-profundo">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}
