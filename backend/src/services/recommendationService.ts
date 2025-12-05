import { Plan } from "../models/plan";
import { getAllPlans } from "./planService";

export interface UserPreferences {
  city?: string;
  operator?: string;
  maxBudget?: number;
  profile?: "basic" | "family" | "premium"; 
  minSpeed?: number; 
  minDataCap?: number; 
}

export interface RecommendedPlan extends Plan {
  score: number; // Pontuação de recomendação (0-100)
  matchReasons: string[]; // Razões da recomendação
}

export interface RecommendationResult {
  recommended: RecommendedPlan; // Plano mais recomendado
}

function calculatePlanScore(
  plan: Plan,
  preferences: UserPreferences
): { score: number; reasons: string[] } {
  let score = 0;
  const reasons: string[] = [];

  // 1. Cidade (peso: 30 pontos)
  if (preferences.city) {
    if (plan.city.toLowerCase() === preferences.city.toLowerCase()) {
      score += 30;
      reasons.push(`Disponível em ${plan.city}`);
    }
  }

  // 2. Operadora (peso: 20 pontos)
  if (preferences.operator) {
    if (plan.operator.toLowerCase() === preferences.operator.toLowerCase()) {
      score += 20;
      reasons.push(`Operadora ${plan.operator}`);
    }
  }

  // 3. Orçamentoo peso: 30 pontos
  if (preferences.maxBudget) {
    if (plan.price <= preferences.maxBudget) {
      const budgetRatio = plan.price / preferences.maxBudget;
      // Quanto mais próximo do orçamento (mas dentro), melhor
      // Plano que usa 80-100% do orçamento ganha mais pontos
      if (budgetRatio >= 0.8 && budgetRatio <= 1.0) {
        score += 30;
        reasons.push(`Dentro do orçamento (R$ ${plan.price.toFixed(2)})`);
      } else if (budgetRatio >= 0.5 && budgetRatio < 0.8) {
        score += 20;
        reasons.push(`Bom custo-benefício (R$ ${plan.price.toFixed(2)})`);
      } else {
        score += 10;
        reasons.push(`Abaixo do orçamento (R$ ${plan.price.toFixed(2)})`);
      }
    } else {
      //plano acima do orçamento perde pontos
      score -= 10;
    }
  }

  // 4 Perfil do usuário (peso: 20 pontos
  if (preferences.profile) {
    const speedValue = parseSpeedToNumber(plan.speed);
    
    switch (preferences.profile) {
      case "basic":
        //Perfil básico  prioriza menor preço
        if (plan.price < 80) {
          score += 20;
          reasons.push("Ideal para uso básico");
        } else if (plan.price < 120) {
          score += 10;
        }
        break;
      
      case "family":
        //   Perfil família: prioriza mais franquiaa
        if (plan.dataCap >= 500) {
          score += 20;
          reasons.push("Franquia ideal para família");
        } else if (plan.dataCap >= 300) {
          score += 10;
        }
        break;
      
      case "premium":
        // Perfil premium prioriza mais velocidade

        if (speedValue >= 500) {
          score += 20;
          reasons.push("Alta velocidade para uso intenso");
        } else if (speedValue >= 300) {
          score += 10;
        }
        break;
    }
  }

  // 5. Velocidade mínima (peso: 10 pontos)
  if (preferences.minSpeed) {
    const speedValue = parseSpeedToNumber(plan.speed);
    if (speedValue >= preferences.minSpeed) {
      score += 10;
      reasons.push(`Velocidade de ${plan.speed}`);
    } else {
      score -= 5; //Penaliza se não atende velocidade mínima que cliente coloco
    }
  }

  // 6. Franquia minima 10 pontos
  if (preferences.minDataCap) {
    if (plan.dataCap >= preferences.minDataCap) {
      score += 10;
      reasons.push(`Franquia de ${plan.dataCap}GB`);
    } else {
      score -= 5; // Penaliza se não atende franquia minima 
    }
  }

  // Garantir que o score fique entre 0 e 100
  score = Math.max(0, Math.min(100, score));

  return { score, reasons };
}

/**
 * Converte string de velocidade (ex: "100Mbps", "1Gbps") para número em Mbps
 */
function parseSpeedToNumber(speed: string): number {
  const normalized = speed.toLowerCase().trim();
  
  if (normalized.includes("gbps")) {
    const value = parseFloat(normalized.replace("gbps", "").trim());
    return value * 1000; // Converte Gbps para Mbps
  }
  
  if (normalized.includes("mbps")) {
    return parseFloat(normalized.replace("mbps", "").trim());
  }
  
  return 0;
}

export function recommendPlans(
  preferences: UserPreferences
): RecommendationResult {
  const allPlans = getAllPlans();
  
  // Calcular score para cada um plano
  const plansWithScore: RecommendedPlan[] = allPlans.map((plan) => {
    const { score, reasons } = calculatePlanScore(plan, preferences);
    return {
      ...plan,
      score,
      matchReasons: reasons,
    };
  });

  // Filtrar planos que não atendem criterios obrigatoriios
  let filteredPlans = plansWithScore;

  //Filtrar por cidade especificada
  if (preferences.city) {
    filteredPlans = filteredPlans.filter(
      (plan) => plan.city.toLowerCase() === preferences.city!.toLowerCase()
    );
  }

  // Filtrar por operadora 
  if (preferences.operator) {
    filteredPlans = filteredPlans.filter(
      (plan) => plan.operator.toLowerCase() === preferences.operator!.toLowerCase()
    );
  }

  //Filtrar o orçamento 
  if (preferences.maxBudget) {
    filteredPlans = filteredPlans.filter(
      (plan) => plan.price <= preferences.maxBudget!
    );
  }

  // Filtrar por velocidade minima se foi colocada 
  if (preferences.minSpeed) {
    filteredPlans = filteredPlans.filter((plan) => {
      const speedValue = parseSpeedToNumber(plan.speed);
      return speedValue >= preferences.minSpeed!;
    });
  }

  // Filtrar por franquia minima 
  if (preferences.minDataCap) {
    filteredPlans = filteredPlans.filter(
      (plan) => plan.dataCap >= preferences.minDataCap!
    );
  }

  // Se nao houver planos filtrados, usar todos 
  if (filteredPlans.length === 0) {
    filteredPlans = plansWithScore;
  }

  // Ordenar por score maior primeiro
  filteredPlans.sort((a, b) => b.score - a.score);

  // Retornar o mais recomendado
  const recommended = filteredPlans[0];

  return {
    recommended,
  };
}
