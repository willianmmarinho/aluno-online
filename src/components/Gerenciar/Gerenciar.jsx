import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Gerenciar.css";

export default function Gerenciar() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ nome: "", cpf: "" });

  useEffect(() => {
    // Recupera os dados do usuário do localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/", { replace: true });
    window.location.reload();
  };

  return (
    <div className="gerenciar-container">
      <h2>Painel de Gerenciamento</h2>
      <p className="bem-vindo">Bem-vindo, <strong>{user.nome}</strong>!</p>
      <p className="cpf">CPF: {user.cpf}</p>

      <div className="button-group">
        <button className="action-button" onClick={() => navigate("/presencas")}>
          📅 Ver Presenças
        </button>

        <button className="logout-button" onClick={handleLogout}>
          🚪 Sair
        </button>
      </div>
    </div>
  );
}
