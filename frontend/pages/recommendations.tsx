import { useState } from "react";
import { useRouter } from "next/router";
import api, { fetchRecommendations, RecommendationParams, RecommendationResult } from "../services/api";
import PlanCard from "../components/PlanCard";
import Menu from "../components/Menu";
import Footer from "../components/Footer";

const OPERATORS = ["Vivo", "Claro", "TIM", "Oi"];
const CITIES = [
  "São Paulo",
  "Rio de Janeiro",
  "Belo Horizonte",
  "Curitiba",
  "Recife",
  "Porto Alegre",
  "Salvador",
  "Fortaleza",
  "Brasília",
];
const PROFILES = [
  { value: "basic", label: "Básico - Uso pessoal" },
  { value: "family", label: "Família - Múltiplos usuários" },
  { value: "premium", label: "Premium - Uso intenso" },
];

export default function Recommendations() {
  const router = useRouter();
  const [preferences, setPreferences] = useState<RecommendationParams>({});
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setPreferences((prev) => ({
      ...prev,
      [name]: value ? value : undefined,
    }));
  };

  const handleNumberChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setPreferences((prev) => ({
      ...prev,
      [name]: value ? Number(value) : undefined,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const data = await fetchRecommendations(preferences);
      setResult(data);
    } catch (err: any) {
      setError(err.response?.data?.error || "Erro ao buscar recomendações");
      console.error("Error fetching recommendations:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Menu />
      <div style={{ padding: "40px 20px", maxWidth: 1200, margin: "0 auto" }}>
        <h1
          style={{
            color: "#00897b",
            fontSize: 32,
            fontWeight: 700,
            marginBottom: 8,
          }}
        >
          Recomendação Inteligente de Planos
        </h1>
        <p style={{ color: "#666", fontSize: 16, marginBottom: 32 }}>
          Informe suas preferências e receba recomendações personalizadas dos
          melhores planos para você!
        </p>

        {/* Formulário de Preferências */}
        <form
          onSubmit={handleSubmit}
          style={{
            background: "#f7fafc",
            borderRadius: 16,
            padding: 32,
            marginBottom: 40,
            boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: 20,
              marginBottom: 24,
            }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  color: "#00897b",
                  fontWeight: 600,
                  fontSize: 15,
                  marginBottom: 8,
                }}
              >
                Cidade *
              </label>
              <select
                name="city"
                value={preferences.city || ""}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 8,
                  border: "1.5px solid #b2dfdb",
                  background: "#fff",
                  fontSize: 15,
                }}
              >
                <option value="">Selecione sua cidade</option>
                {CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  color: "#00897b",
                  fontWeight: 600,
                  fontSize: 15,
                  marginBottom: 8,
                }}
              >
                Operadora (opcional)
              </label>
              <select
                name="operator"
                value={preferences.operator || ""}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 8,
                  border: "1.5px solid #b2dfdb",
                  background: "#fff",
                  fontSize: 15,
                }}
              >
                <option value="">Qualquer operadora</option>
                {OPERATORS.map((op) => (
                  <option key={op} value={op}>
                    {op}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  color: "#00897b",
                  fontWeight: 600,
                  fontSize: 15,
                  marginBottom: 8,
                }}
              >
                Orçamento Máximo (R$)
              </label>
              <input
                type="number"
                name="maxBudget"
                value={preferences.maxBudget || ""}
                onChange={handleNumberChange}
                placeholder="Ex: 150"
                min="0"
                step="0.01"
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 8,
                  border: "1.5px solid #b2dfdb",
                  background: "#fff",
                  fontSize: 15,
                }}
              />
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  color: "#00897b",
                  fontWeight: 600,
                  fontSize: 15,
                  marginBottom: 8,
                }}
              >
                Perfil de Uso
              </label>
              <select
                name="profile"
                value={preferences.profile || ""}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 8,
                  border: "1.5px solid #b2dfdb",
                  background: "#fff",
                  fontSize: 15,
                }}
              >
                <option value="">Selecione seu perfil</option>
                {PROFILES.map((profile) => (
                  <option key={profile.value} value={profile.value}>
                    {profile.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  color: "#00897b",
                  fontWeight: 600,
                  fontSize: 15,
                  marginBottom: 8,
                }}
              >
                Velocidade Mínima (Mbps)
              </label>
              <input
                type="number"
                name="minSpeed"
                value={preferences.minSpeed || ""}
                onChange={handleNumberChange}
                placeholder="Ex: 100"
                min="0"
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 8,
                  border: "1.5px solid #b2dfdb",
                  background: "#fff",
                  fontSize: 15,
                }}
              />
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  color: "#00897b",
                  fontWeight: 600,
                  fontSize: 15,
                  marginBottom: 8,
                }}
              >
                Franquia Mínima (GB)
              </label>
              <input
                type="number"
                name="minDataCap"
                value={preferences.minDataCap || ""}
                onChange={handleNumberChange}
                placeholder="Ex: 200"
                min="0"
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 8,
                  border: "1.5px solid #b2dfdb",
                  background: "#fff",
                  fontSize: 15,
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              background: "linear-gradient(90deg, #00897b 60%, #00695c 100%)",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "14px 32px",
              fontWeight: 700,
              fontSize: 16,
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
              boxShadow: "0 2px 8px rgba(0,137,123,0.3)",
            }}
          >
            {loading ? "Buscando recomendações..." : "Buscar Recomendações"}
          </button>
        </form>

        {/* Erro */}
        {error && (
          <div
            style={{
              background: "#ffebee",
              color: "#c62828",
              padding: 16,
              borderRadius: 8,
              marginBottom: 24,
              border: "1px solid #ef5350",
            }}
          >
            {error}
          </div>
        )}

        {/* Resultados */}
        {result && (
          <div>
            {/* Plano Mais Recomendado */}
            <div style={{ marginBottom: 40 }}>
              <h2
                style={{
                  color: "#00897b",
                  fontSize: 24,
                  fontWeight: 700,
                  marginBottom: 20,
                }}
              >
                Plano Mais Recomendado
              </h2>

              <div
                style={{
                  background: "#fff",
                  border: "3px solid #00897b",
                  borderRadius: 16,
                  padding: 24,
                  boxShadow: "0 4px 16px rgba(0,137,123,0.2)",
                }}
              >
                <PlanCard plan={result.recommended} />
                <div style={{ marginTop: 16 }}>
                  <h3
                    style={{
                      color: "#00897b",
                      fontSize: 18,
                      fontWeight: 600,
                      marginBottom: 12,
                    }}
                  >
                    Por que este plano?
                  </h3>
                  <ul style={{ margin: 0, paddingLeft: 20, color: "#555" }}>
                    {result.recommended.matchReasons.map((reason, index) => (
                      <li key={index} style={{ marginBottom: 8 }}>
                        {reason}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Link para voltar */}
        <div style={{ marginTop: 40, textAlign: "center" }}>
          <button
            onClick={() => router.push("/")}
            style={{
              background: "transparent",
              color: "#00897b",
              border: "2px solid #00897b",
              borderRadius: 8,
              padding: "10px 24px",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            ← Voltar para Busca
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
}
