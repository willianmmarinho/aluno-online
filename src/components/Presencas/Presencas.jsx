import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import "./Presencas.css";

function Presencas() {
  const [presencas, setPresencas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [questionario, setQuestionario] = useState(null);
  const [questionarioAberto, setQuestionarioAberto] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPresencas = async () => {
      try {
        const response = await api.get("/aluno/presencas");
        if (Array.isArray(response.data)) {
          setPresencas(
            response.data.map((p) => ({
              ...p,
              numeroSemana: p.numeroSemana ?? null,
            }))
          );
        } else {
          setPresencas([]);
        }
      } catch (error) {
        console.error("Erro ao carregar presenças:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPresencas();
  }, []);

  const fetchQuestionario = async (numeroSemana) => {
    try {
      const response = await api.get("/aluno/questionarios");
      const q = response.data.find((q) => q.numero_semana === numeroSemana);

      if (q) {
        setQuestionario(q);
        setQuestionarioAberto(true);
      } else {
        alert("Nenhum questionário encontrado para essa semana.");
      }
    } catch (error) {
      console.error("Erro ao carregar questionário:", error);
    }
  };

  const handleFaltaClick = (numeroSemana) => {
    fetchQuestionario(numeroSemana);
  };

  if (loading)
    return <div className="presencas-container">Carregando presenças...</div>;

  return (
    <div className="presencas-container">
      <button className="voltar-button" onClick={() => navigate("/gerenciar")}>
        ← Voltar
      </button>

      <h2>Minhas Presenças</h2>

      {presencas.length === 0 ? (
        <p className="nenhuma-presenca">Nenhuma presença encontrada.</p>
      ) : (
        <div className="tabela-container">
          <table className="tabela-presencas">
            <thead>
              <tr>
                <th>Data</th>
                <th>Grupo</th>
                <th>Tratamento</th>
                <th>Sala / Nº Questionário</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {presencas.map((p, index) => (
                <tr key={index}>
                  <td>{p.data ?? "-"}</td>
                  <td>{p.grupo ?? "-"}</td>
                  <td>{p.tipoTratamento ?? "-"}</td>
                  <td>
                    {p.salaNome} {p.salaNumero ? `(${p.salaNumero})` : ""}{" "}
                    {p.status === "Falta" && p.numeroSemana
                      ? ` / Q${p.numeroSemana}`
                      : ""}
                  </td>
                  <td
                    className={
                      p.status === "Presente"
                        ? "status-presente"
                        : p.status === "Falta"
                          ? "status-falta"
                          : "status-outro"
                    }
                  >
                    {p.status}
                    {p.status === "Falta" && p.numeroSemana && (
                      <button
                        className="ver-questionario-button"
                        onClick={() => handleFaltaClick(p.numeroSemana)}
                      >
                        Ver Questionário
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {questionarioAberto && questionario && (
        <div className="questionario-container">
          <h3>Questionário da semana {questionario.numero_semana}</h3>
          {questionario.questoes.map((q) => (
            <div key={q.id} className="questao">
              <p>{q.pergunta}</p>
              <ul>
                {q.respostas.map((r) => (
                  <li key={r.id}>{r.descricao}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Presencas;
