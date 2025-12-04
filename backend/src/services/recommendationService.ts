import { ScoredPlan, UserPreferences, UserProfile } from "../models/recomendation"
import { allPlansMock, getAllPlans } from "./planService"



function normalizeSpeed(speed: string): number{
    const lower = speed.toLowerCase()

    if (lower.includes("gbps")) {
        const value = parseFloat(lower.replace("gbps", ""))
        return value * 1000
    }
  
    if (lower.includes("mbps")) {
        return parseFloat(lower.replace("mbps", ""))
    }
    
    return 0
}

export default function getRecommendations(preferences: UserPreferences): ScoredPlan[]{
    const allPlans = getAllPlans()

    const candidates = allPlans.filter(
      plan => plan.city.toLowerCase() === preferences.city.toLowerCase()
    )

    const scoredPlans = candidates.map(plan => {
      let score = 0
      const reasons: string[] = []
      const speedMbps = normalizeSpeed(plan.speed)


      if (preferences.maxPrice) {
        if (plan.price <= preferences.maxPrice) {
          score += 100
          reasons.push("Dentro do orçamento")
        } else {
          score -= 50
        }
      }

      if (preferences.operator && 
          plan.operator.toLowerCase() === preferences.operator.toLowerCase()) {
        score += 50
        reasons.push(`Operadora preferida (${plan.operator})`)
      }

      switch (preferences.profile) {
        case UserProfile.BASIC:
          if (plan.price < 80) {
            score += 100
            reasons.push("Preço super baixo")
          }
          break

        case UserProfile.WORK:
        default:
          if (speedMbps >= 100 && plan.price < 150) {
            score += 60
            reasons.push("Custo-benefício equilibrado")
          }
          break
      }

      return {
        ...plan,
        score,
        matchReasons: reasons,
        isBestFit: false
      } as ScoredPlan
    })

    scoredPlans.sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score
      }
      return a.price - b.price
    })


    if (scoredPlans.length > 0) {
      scoredPlans[0].isBestFit = true
    }

    return scoredPlans
  }


