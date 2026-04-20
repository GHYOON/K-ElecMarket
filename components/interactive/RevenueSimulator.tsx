"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import {
  defaultSimInput,
  simulateMonthlyRevenue,
  type SimInput,
} from "@/lib/revenue";
import { formatKrw } from "@/lib/format";
import { RevenueBreakdownChart } from "@/components/charts/RevenueBreakdownChart";

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  suffix,
  displayValue,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  suffix?: string;
  displayValue?: string;
}) {
  return (
    <label className="block">
      <div className="mb-1 flex items-baseline justify-between">
        <span className="text-sm font-medium text-slate-200">{label}</span>
        <span className="text-sm font-semibold text-power-cyan">
          {displayValue ?? value}
          {suffix ? <span className="ml-0.5 text-slate-400">{suffix}</span> : null}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-power-cyan"
      />
    </label>
  );
}

export function RevenueSimulator() {
  const t = useTranslations("revenue");
  const [input, setInput] = useState<SimInput>(defaultSimInput);

  const output = useMemo(() => simulateMonthlyRevenue(input), [input]);

  const mixSum =
    input.mix.solar + input.mix.ess + input.mix.dr;
  const mixBalanced = Math.abs(mixSum - 1) < 0.001;

  const update = <K extends keyof SimInput>(key: K, value: SimInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: value }));

  const updateMix = (key: keyof SimInput["mix"], value: number) =>
    setInput((prev) => ({ ...prev, mix: { ...prev.mix, [key]: value } }));

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="surface-strong space-y-5 p-6 lg:col-span-2">
        <h3 className="text-lg font-semibold text-white">{t("simulatorTitle")}</h3>

        <Slider
          label={t("simCapacity")}
          value={input.capacityKw}
          min={100}
          max={20000}
          step={100}
          onChange={(v) => update("capacityKw", v)}
          displayValue={formatKrw(input.capacityKw)}
          suffix="kW"
        />

        <div className="grid grid-cols-3 gap-3">
          <Slider
            label={t("simSolar")}
            value={Math.round(input.mix.solar * 100)}
            min={0}
            max={100}
            step={5}
            onChange={(v) => updateMix("solar", v / 100)}
            suffix="%"
          />
          <Slider
            label={t("simEss")}
            value={Math.round(input.mix.ess * 100)}
            min={0}
            max={100}
            step={5}
            onChange={(v) => updateMix("ess", v / 100)}
            suffix="%"
          />
          <Slider
            label={t("simDr")}
            value={Math.round(input.mix.dr * 100)}
            min={0}
            max={100}
            step={5}
            onChange={(v) => updateMix("dr", v / 100)}
            suffix="%"
          />
        </div>
        {!mixBalanced ? (
          <p className="text-xs text-power-solar">
            {t("simMixWarning")} ({Math.round(mixSum * 100)}%)
          </p>
        ) : null}

        <Slider
          label={t("simAccuracy")}
          value={Math.round(input.forecastAccuracy * 100)}
          min={50}
          max={100}
          step={1}
          onChange={(v) => update("forecastAccuracy", v / 100)}
          suffix="%"
        />

        <Slider
          label={t("simAncillary")}
          value={Math.round(input.ancillaryShare * 100)}
          min={0}
          max={60}
          step={5}
          onChange={(v) => update("ancillaryShare", v / 100)}
          suffix="%"
        />

        <Slider
          label={t("simAvgSmp")}
          value={input.avgSmpKrwPerKwh}
          min={80}
          max={250}
          step={1}
          onChange={(v) => update("avgSmpKrwPerKwh", v)}
          suffix="원/kWh"
        />

        <Slider
          label={t("simRtPremium")}
          value={Math.round(input.avgRealtimePremium * 100)}
          min={0}
          max={30}
          step={1}
          onChange={(v) => update("avgRealtimePremium", v / 100)}
          suffix="%"
        />

        <Slider
          label={t("simCapacityFee")}
          value={input.capacityFeeKrwPerKwMonth}
          min={0}
          max={12000}
          step={100}
          onChange={(v) => update("capacityFeeKrwPerKwMonth", v)}
          displayValue={formatKrw(input.capacityFeeKrwPerKwMonth)}
          suffix="원"
        />

        <button
          type="button"
          onClick={() => setInput(defaultSimInput)}
          className="btn-ghost w-full"
        >
          {t("simReset")}
        </button>
      </div>

      <div className="lg:col-span-3">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="surface p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              {t("simMonthlyTotal")}
            </p>
            <p className="mt-2 text-3xl font-bold text-power-cyan">
              ₩ {formatKrw(output.total)}
            </p>
          </div>
          <div className="surface p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              {t("simAnnualTotal")}
            </p>
            <p className="mt-2 text-3xl font-bold text-white">
              ₩ {formatKrw(output.total * 12)}
            </p>
          </div>
        </div>

        <div className="surface mt-4 p-5">
          <p className="mb-3 text-sm font-semibold text-white">
            {t("simBreakdown")}
          </p>
          <RevenueBreakdownChart
            output={output}
            labels={{
              monthly: t("simMonthlyTotal"),
              energy: t("streamEnergy"),
              capacity: t("streamCapacity"),
              ancillary: t("streamAncillary"),
              penalty: t("streamPenalty"),
            }}
          />
        </div>
      </div>
    </div>
  );
}
