import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import "./Login.css";
import logo from "../../assets/logo.ico";

export default function Login() {
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await api.post("/login", { cpf, senha });

      // Salva token
      localStorage.setItem("token", response.data.token);

      // Salva os dados do usuário
      localStorage.setItem("user", JSON.stringify(response.data.user));

      // Redireciona para rota protegida
      navigate("/gerenciar");
    } catch (err) {
      if (err.response) setError(err.response.data.message || "Erro no login");
      else setError("Erro na conexão com o servidor.");
    }
  };

  return (
    <div className="login-container">
      <img src={logo} alt="Logo" className="login-logo" />
      <h2>Login</h2>
      {error && <p className="login-error">{error}</p>}

      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>CPF:</label>
          <input
            type="text"
            value={cpf}
            onChange={(e) => setCpf(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Senha:</label>
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="login-button">
          Entrar
        </button>
      </form>
    </div>
  );
}
