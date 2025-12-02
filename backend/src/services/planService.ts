import { Plan } from "../models/plan";

export const allPlansMock: Plan[] = [
  {
    id: 1,
    name: "Plano Básico",
    speed: "100Mbps",
    price: 79.9,
    operator: "Vivo",
    city: "São Paulo",
    dataCap: 200,
  },
  {
    id: 2,
    name: "Plano Intermediário",
    speed: "300Mbps",
    price: 99.9,
    operator: "Claro",
    city: "Rio de Janeiro",
    dataCap: 400,
  },
  {
    id: 3,
    name: "Plano Premium",
    speed: "600Mbps",
    price: 149.9,
    operator: "TIM",
    city: "Belo Horizonte",
    dataCap: 800,
  },
  {
    id: 4,
    name: "Plano Família",
    speed: "500Mbps",
    price: 129.9,
    operator: "Vivo",
    city: "Curitiba",
    dataCap: 600,
  },
  {
    id: 5,
    name: "Plano Ultra",
    speed: "1Gbps",
    price: 199.9,
    operator: "Claro",
    city: "São Paulo",
    dataCap: 1000,
  },
  {
    id: 6,
    name: "Plano Econômico",
    speed: "50Mbps",
    price: 59.9,
    operator: "Oi",
    city: "Recife",
    dataCap: 100,
  },
  {
    id: 7,
    name: "Plano Regional",
    speed: "200Mbps",
    price: 89.9,
    operator: "TIM",
    city: "Porto Alegre",
    dataCap: 300,
  },
  {
    id: 8,
    name: "Plano Flex",
    speed: "400Mbps",
    price: 109.9,
    operator: "Vivo",
    city: "Salvador",
    dataCap: 500,
  },
  {
    id: 9,
    name: "Plano Jovem",
    speed: "150Mbps",
    price: 69.9,
    operator: "Claro",
    city: "Fortaleza",
    dataCap: 250,
  },
  {
    id: 10,
    name: "Plano Top",
    speed: "2Gbps",
    price: 299.9,
    operator: "TIM",
    city: "Brasília",
    dataCap: 2000,
  },
  {
    id: 11,
    name: "Vivo Turbo",
    speed: "250Mbps",
    price: 109.9,
    operator: "Vivo",
    city: "Campinas",
    dataCap: 350,
  },
  {
    id: 12,
    name: "Vivo Max",
    speed: "800Mbps",
    price: 179.9,
    operator: "Vivo",
    city: "São Paulo",
    dataCap: 1200,
  },
  {
    id: 13,
    name: "Vivo Light",
    speed: "70Mbps",
    price: 64.9,
    operator: "Vivo",
    city: "Ribeirão Preto",
    dataCap: 150,
  },
  {
    id: 14,
    name: "Vivo Família Plus",
    speed: "600Mbps",
    price: 139.9,
    operator: "Vivo",
    city: "São Paulo",
    dataCap: 900,
  },
  {
    id: 15,
    name: "Vivo Ultra HD",
    speed: "1.5Gbps",
    price: 249.9,
    operator: "Vivo",
    city: "Sorocaba",
    dataCap: 1800,
  },
  {
    id: 16,
    name: "Vivo Conecta+",
    speed: "120Mbps",
    price: 89.9,
    operator: "Vivo",
    city: "São Paulo",
    dataCap: 220,
  },
  {
    id: 17,
    name: "Vivo Família 400",
    speed: "400Mbps",
    price: 129.9,
    operator: "Vivo",
    city: "São Paulo",
    dataCap: 700,
  },
  {
    id: 18,
    name: "Vivo Ultra 2Gbps",
    speed: "2Gbps",
    price: 299.9,
    operator: "Vivo",
    city: "São Paulo",
    dataCap: 2200,
  },
  {
    id: 19,
    name: "Vivo Light 60",
    speed: "60Mbps",
    price: 59.9,
    operator: "Vivo",
    city: "São Paulo",
    dataCap: 120,
  },
  {
    id: 20,
    name: "Vivo Max 900",
    speed: "900Mbps",
    price: 189.9,
    operator: "Vivo",
    city: "São Paulo",
    dataCap: 1400,
  },
];

export function getPlans(): Plan[] {
  return allPlansMock;
}

export function getAllPlans(): Plan[] {
  return allPlansMock;
}

export function parseSpeedValue(speedStr: string): number {
  if (!speedStr) return 0;
  const s = String(speedStr).toLowerCase();
  if (s.includes("gbps")) {
    const num = parseFloat(s.replace("gbps", ""));
    return isNaN(num) ? 0 : num * 1000;
  }
  const num = parseFloat(s.replace(/[^0-9.]/g, ""));
  return isNaN(num) ? 0 : num;
}

export function filterByMinSpeed(plans: Plan[], minSpeed?: number): Plan[] {
  if (minSpeed === undefined) return plans;
  return plans.filter((plan) => parseSpeedValue(plan.speed) >= minSpeed);
}

export function filterByMaxPrice(plans: Plan[], maxPrice?: number): Plan[] {
  if (maxPrice === undefined) return plans;
  return plans.filter((plan) => plan.price <= maxPrice);
}

export function transformPlanForResponse(plan: Plan): Plan {
  return { ...plan };
}

export function applyPlanFilters(
  plans: Plan[],
  minSpeed?: number,
  maxPrice?: number
): Plan[] {
  let result = plans;
  result = filterByMinSpeed(result, minSpeed);
  result = filterByMaxPrice(result, maxPrice);
  return result.map(transformPlanForResponse);
}

export interface PlanSearchFilters {
  minPrice?: number;
  maxPrice?: number;
  minDataCap?: number;
  maxDataCap?: number;
  operator?: string;
  city?: string;
  name?: string;
}

export interface PaginatedPlans {
  plans: Plan[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

let filteredPlansCache: Plan[] | null = null;
let lastFiltersCache: string | null = null;

export function searchPlans(
  filters: PlanSearchFilters,
  page: number = 1,
  pageSize: number = 5,
  sortBy: string | undefined = undefined,
  sortOrder: "asc" | "desc" = "asc"
): PaginatedPlans {
  const filtersKey = JSON.stringify(filters);

  if (lastFiltersCache !== filtersKey) {
    let filtered = allPlansMock;
    if (filters.minPrice !== undefined) {
      filtered = filtered.filter((plan) => plan.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
      filtered = filtered.filter((plan) => plan.price <= filters.maxPrice!);
    }
    if (filters.minDataCap !== undefined) {
      filtered = filtered.filter((plan) => plan.dataCap >= filters.minDataCap!);
    }
    if (filters.maxDataCap !== undefined) {
      filtered = filtered.filter((plan) => plan.dataCap <= filters.maxDataCap!);
    }
    if (filters.operator) {
      filtered = filtered.filter(
        (plan) =>
          plan.operator.toLowerCase() === filters.operator!.toLowerCase()
      );
    }
    if (filters.city) {
      filtered = filtered.filter(
        (plan) => plan.city.toLowerCase() === filters.city!.toLowerCase()
      );
    }
    if (filters.name) {
      filtered = filtered.filter((plan) =>
        plan.name.toLowerCase().includes(filters.name!.toLowerCase())
      );
    }
    filteredPlansCache = filtered;
    lastFiltersCache = filtersKey;
  }


  const working = filteredPlansCache ? [...filteredPlansCache] : [];

  if (working.length) {
    const key = sortBy || "price";
    const order = sortOrder === "desc" ? -1 : 1;
    working.sort((a, b) => {
      const va: any = (a as any)[key];
      const vb: any = (b as any)[key];
      if (va === undefined && vb === undefined) return 0;
      if (va === undefined) return 1 * order;
      if (vb === undefined) return -1 * order;
      if (typeof va === "number" && typeof vb === "number") {
        return (va - vb) * order;
      }
  
      const numA = parseFloat(String(va).replace(/[^0-9\.]/g, ""));
      const numB = parseFloat(String(vb).replace(/[^0-9\.]/g, ""));
      if (!isNaN(numA) && !isNaN(numB)) {
        return (numA - numB) * order;
      }

      return String(va).localeCompare(String(vb)) * order;
    });
  }

  const total = working.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const plans = working.slice(start, end);

  return {
    plans,
    total,
    page,
    pageSize,
    totalPages,
  };
}
