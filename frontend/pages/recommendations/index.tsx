import React, { useState, useCallback } from 'react'
import { fetchRecommendations, RecommendationsParams } from '../../services/api'

const UserProfile = {
  WORK: "WORK",
  BASIC: "BASIC",
}
const OPERATORS = ["Vivo", "Claro", "TIM", "Oi"]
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
]


const App = () => {
  const [city, setCity] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [profile, setProfile] = useState(UserProfile.WORK)
  const [operator, setoperator] = useState('')
  const [recommendations, setRecommendations] = useState([])
  const [error, setError] = useState(null)

  const submit = useCallback(async (e: any) => {
    e.preventDefault()
    setError(null)
    setRecommendations([])
    
    const requestParams: RecommendationsParams = {
        city: city.toString(),
        maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
        profile,
        operator: operator,
    }
    
    try {
      const data = await fetchRecommendations(requestParams)
      setRecommendations(data || [])

    } catch (err) {
      let errorMessage = "Erro ao buscar recomendações"
      setError(errorMessage)
    }
  }, [city, maxPrice, profile, operator])

  return (
    <div>
      <h1>Recomendador de Planos</h1>

      <form onSubmit={submit}>
        <div style={{ marginBottom: '10px' }}>
          <select
              name="city"
              onChange={(e) => setCity(e.target.value)}
              defaultValue=""
              style={{
                padding: 10,
                borderRadius: 8,
                border: "1.5px solid #b2dfdb",
                background: "#fff",
                fontSize: 15,
              }}
            >
              <option value="">Selecione</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="maxPrice">Orçamento Máximo (R$):</label>
          <input
            id="maxPrice"
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Ex: 120.00"
            min="0"
            step="0.01"
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="profile">Perfil de Uso:</label>
          <select
            id="profile"
            value={profile}
            onChange={(e) => setProfile(e.target.value)}
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          >
            <option value={UserProfile.WORK}>Trabalho</option>
            <option value={UserProfile.BASIC}>Basico</option>
          </select>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <select
              name="operator"
              onChange={(e) => setoperator(e.target.value)}
              defaultValue=""
              style={{
                padding: 10,
                borderRadius: 8,
                border: "1.5px solid #b2dfdb",
                background: "#fff",
                fontSize: 15,
              }}
            >
              <option value="">Selecione</option>
              {OPERATORS.map((op) => (
                <option key={op} value={op}>
                  {op}
                </option>
              ))}
            </select>
        </div>
        
        <button
          type="submit"
          style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none' }}
        >
            Buscar
        </button>
      </form>

      {error && (
        <div style={{ color: 'red' }}>
          Erro: {error}
        </div>
      )}

      {recommendations.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h2>Planos Recomendados ({recommendations.length})</h2>
          {recommendations.map((plan) => (
            <div
              key={plan.id}
              style={{
                border: plan.isBestFit ? '2px solid green' : '1px solid #ddd',
                padding: '10px',
                marginBottom: '10px',
                backgroundColor: plan.isBestFit ? '#e6ffe6' : 'white',
              }}
            >
              <h3>
                {plan.name}
                {plan.isBestFit && (
                  <span style={{ marginLeft: '10px', backgroundColor: 'green', color: 'white', padding: '2px 2px'}}>
                    MELHOR ESCOLHA
                  </span>
                )}
              </h3>
              <p>
                <strong>Preço:</strong> R$ {plan.price.toFixed(2)} |
                <strong> Velocidade:</strong> {plan.speed} |
                <strong> Dados:</strong> {plan.dataCap}GB |
                <strong> Operadora:</strong> {plan.operator}
              </p>
              <p style={{ fontSize: '12px', color: '#555' }}>
                Pontos: {plan.score} | Razões: {plan.matchReasons.join(', ') || 'Nenhuma'}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App