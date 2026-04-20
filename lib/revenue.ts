import { clamp } from "./format";

export type ResourceMix = {
  /** 0..1; solar + ess + dr should sum to 1 */
  solar: number;
  ess: number;
  dr: number;
};

export type SimInput = {
  /** Installed capacity in kW */
  capacityKw: number;
  mix: ResourceMix;
  /** Forecast accuracy, 0..1 (1 = perfect) */
  forecastAccuracy: number;
  /** Average day-ahead SMP, KRW/kWh */
  avgSmpKrwPerKwh: number;
  /** Uplift of real-time vs day-ahead, e.g. 0.08 = +8% */
  avgRealtimePremium: number;
  /** Capacity fee per kW per month, KRW */
  capacityFeeKrwPerKwMonth: number;
  /** Share of capacity offered to ancillary services, 0..1 */
  ancillaryShare: number;
};

export type SimOutput = {
  energy: number;
  capacity: number;
  ancillary: number;
  imbalancePenalty: number;
  total: number;
};

/**
 * Assumed representative utilization factor per resource type.
 * Solar ~15% CF in Korea average; ESS ~35% (two-cycle daily dispatch equivalent);
 * DR ~3% (event-based). These are rough modeling knobs for an educational sim.
 */
const CAPACITY_FACTOR: Record<keyof ResourceMix, number> = {
  solar: 0.15,
  ess: 0.35,
  dr: 0.03,
};

const HOURS_PER_MONTH = 24 * 30;

export function simulateMonthlyRevenue(input: SimInput): SimOutput {
  const capacity = Math.max(0, input.capacityKw);
  const accuracy = clamp(input.forecastAccuracy, 0, 1);
  const ancShare = clamp(input.ancillaryShare, 0, 1);
  const premium = Math.max(0, input.avgRealtimePremium);
  const smp = Math.max(0, input.avgSmpKrwPerKwh);
  const capFee = Math.max(0, input.capacityFeeKrwPerKwMonth);

  const mixSum = input.mix.solar + input.mix.ess + input.mix.dr;
  const mix: ResourceMix =
    mixSum > 0
      ? {
          solar: input.mix.solar / mixSum,
          ess: input.mix.ess / mixSum,
          dr: input.mix.dr / mixSum,
        }
      : { solar: 0, ess: 0, dr: 0 };

  // Monthly energy (kWh) = capacity * hours * weighted CF * ancillary reservation factor
  const weightedCf =
    mix.solar * CAPACITY_FACTOR.solar +
    mix.ess * CAPACITY_FACTOR.ess +
    mix.dr * CAPACITY_FACTOR.dr;

  // Reserving for ancillary reduces energy-available share
  const energyKwh = capacity * HOURS_PER_MONTH * weightedCf * (1 - ancShare * 0.3);

  // Effective per-kWh price: day-ahead baseline plus the realtime premium
  const effectivePrice = smp * (1 + premium);
  const energy = energyKwh * effectivePrice;

  // Capacity fee applies to full installed capacity
  const capacityRevenue = capacity * capFee;

  // Ancillary: roughly proportional to capacity reserved * ancillary price premium.
  // Use 1.8x SMP equivalent hourly rate for the reserved fraction, 720 h/mo.
  const ancillary = capacity * ancShare * smp * 1.8 * 24 * 30 * 0.02;

  // Imbalance penalty scales with (1 - accuracy)^2 and energy value
  const imbalanceFactor = Math.pow(1 - accuracy, 2);
  const imbalancePenalty = energy * imbalanceFactor * 0.25;

  const total = energy + capacityRevenue + ancillary - imbalancePenalty;

  return {
    energy: Math.round(energy),
    capacity: Math.round(capacityRevenue),
    ancillary: Math.round(ancillary),
    imbalancePenalty: Math.round(imbalancePenalty),
    total: Math.round(total),
  };
}

export const defaultSimInput: SimInput = {
  capacityKw: 2000,
  mix: { solar: 0.5, ess: 0.35, dr: 0.15 },
  forecastAccuracy: 0.92,
  avgSmpKrwPerKwh: 135,
  avgRealtimePremium: 0.08,
  capacityFeeKrwPerKwMonth: 6200,
  ancillaryShare: 0.2,
};
