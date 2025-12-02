import { useState } from "react";
import Menu from "../components/Menu";
import Footer from "../components/Footer";
import PlanCard from "../components/PlanCard";
import { recommendPlans } from "../services/api";

const CAPITAIS = [
  "São Paulo",
  "Rio de Janeiro",
  "Belo Horizonte",
  "Curitiba",
  "Recife",
  "Porto Alegre",
  "Salvador",
  "Fortaleza",
  "Brasília",
  "Campinas",
  "Sorocaba",
  "Ribeirão Preto",
];

export default function RecommendPage() {
  const [city, setCity] = useState("");
  const [budget, setBudget] = useState<number | undefined>(undefined);
  const [operator, setOperator] = useState("");
  const [profile, setProfile] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function validateInputs() {
    setError(null);
    if (!city && !budget && !operator && !profile) {
      setError("Por favor, informe pelo menos uma preferência: cidade, orçamento ou operadora.");
      return false;
    }
    if (budget !== undefined && (isNaN(budget) || budget <= 0)) {
      setError("Orçamento inválido. Informe um número maior que 0.");
      return false;
    }
    return true;
  }

  async function handleSubmit(e: any) {
    e.preventDefault();
    if (!validateInputs()) return;
    const prefs: any = {};
    if (city) prefs.city = city;
    if (operator) prefs.operator = operator;
    if (budget) prefs.budget = budget;
    if (profile) prefs.profile = profile;

    setLoading(true);
    setError(null);
    try {
      const res = await recommendPlans({ ...prefs, topN: 12 });
      setResults(res.recommendations || []);
    } catch (err: any) {
      setError("Falha ao buscar recomendações. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Menu />
      <div style={{ padding: 24, display: "flex", gap: 24, alignItems: "flex-start" }}>
        {/* Form card */}
        <div
          style={{
            width: 400,
            borderRadius: 12,
            background: "#fff",
            boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
            padding: 20,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <h2 style={{ margin: 0, color: "#00897b" }}>Recomendar planos</h2>
          <p style={{ marginTop: 0, color: "#666", fontSize: 14 }}>Informe suas preferências</p>

          <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <label style={{ gridColumn: "1 / 3", fontSize: 13, color: "#333" }}>Cidade (capitais)</label>
            <select value={city} onChange={(e) => setCity(e.target.value)} style={{ gridColumn: "1 / 3", padding: 8, borderRadius: 8, border: "1px solid #ddd" }}>
              <option value="">-- Selecione uma capital --</option>
              {CAPITAIS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <label style={{ fontSize: 13, color: "#333" }}>Perfil</label>
            <label style={{ fontSize: 13, color: "#333" }}>Operadora</label>

            <select value={profile} onChange={(e) => setProfile(e.target.value)} style={{ padding: 8, borderRadius: 8, border: "1px solid #ddd" }}>
              <option value="">-- Perfil (opcional) --</option>
              <option value="gamer">Gamer</option>
              <option value="streamer">Streamer</option>
              <option value="family">Família</option>
              <option value="economy">Econômico</option>
            </select>
            <input placeholder="Ex: Vivo" value={operator} onChange={(e) => setOperator(e.target.value)} style={{ padding: 8, borderRadius: 8, border: "1px solid #ddd" }} />

            <label style={{ fontSize: 13, color: "#333" }}>Orçamento (R$)</label>
            <label style={{ fontSize: 13, color: "#333" }}></label>

            <input placeholder="Ex: 150" type="number" value={budget ?? ""} onChange={(e) => setBudget(e.target.value ? Number(e.target.value) : undefined)} style={{ padding: 8, borderRadius: 8, border: "1px solid #ddd" }} />

            <div style={{ gridColumn: "1 / 3", display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ color: "#d32f2f", fontSize: 13 }}>{error}</div>
              <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                <button type="button" onClick={() => { setCity(""); setProfile(""); setOperator(""); setBudget(undefined); setResults([]); setError(null); }} style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #ccc", background: "#fff" }}>Limpar</button>
                <button type="submit" disabled={loading} style={{ padding: "8px 12px", borderRadius: 8, border: "none", background: "#00897b", color: "#fff" }}>{loading ? "Buscando..." : "Recomendar"}</button>
              </div>
            </div>
          </form>
        </div>

        {/* Results */} 
        <div style={{ flex: 1 }}>
          <h3 style={{ marginTop: 0 }}>Resultados</h3>
          {loading ? (
            <div>Carregando...</div>
          ) : results.length === 0 ? (
            <div style={{ color: "#666" }}>Nenhuma recomendação. Preencha o formulário e clique em "Recomendar".</div>
          ) : (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {results.map((r: any, idx: number) => (
                <div key={r.plan.id || idx} style={{ position: "relative" }}>
                  <div style={{ position: "absolute", top: 8, left: 8, background: "#fff", padding: "4px 8px", borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.08)", fontWeight: 700 }}>
                    { (idx === 0) ? "Top" : `#${idx+1}` }
                  </div>
                  <PlanCard plan={r.plan} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
