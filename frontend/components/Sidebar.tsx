"use client";

import { useEffect, useState } from "react";
import type { StationFeature } from "./MapStage";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  selectedStation: StationFeature | null;
  onClearStation: () => void;
  activeFilters: {
    level: string;
    region: string[];
    operator: string;
  };
  metrics: {
    total_stations: number;
    dc_fast: number;
    operators: number;
    countries: number;
  };
  onRefresh?: () => void;
  topOperators?: {
    operator_name?: string;
    operator_id?: string | number;
    count: number;
  }[];
};

function getUsageLabel(usageType?: number) {
  switch (usageType) {
    case 1:
      return "Public — Standard Access";
    case 2:
      return "Private — Restricted";
    case 3:
      return "Privately Owned — Notice Required";
    case 4:
      return "Public — Membership Required";
    case 5:
      return "Public — Pay At Location";
    default:
      return "Public / Open Network Node";
  }
}

export function Sidebar({
  isOpen,
  onClose,
  selectedStation,
  onClearStation,
  activeFilters,
  metrics,
  onRefresh,
  topOperators = [],
}: Props) {
  const API = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

  const [localOperators, setLocalOperators] = useState<
    { operator_name?: string; operator_id?: string | number; count: number }[]
  >([]);

  useEffect(() => {
    if (topOperators.length > 0) return;

    const fetchOperators = async () => {
      try {
        const res = await fetch(`${API}/api/top-operators`);
        if (!res.ok) {
          setLocalOperators([]);
          return;
        }
        const data = await res.json();
        setLocalOperators(Array.isArray(data) ? data : []);
      } catch {
        setLocalOperators([]);
      }
    };

    fetchOperators();
  }, [topOperators, API]);

  const operatorsToShow =
    topOperators.length > 0 ? topOperators : localOperators;

  const unknownOperator = operatorsToShow.find(
    (op) => String(op.operator_id) === "0"
  );

  const validOperators = operatorsToShow
    .filter((op) => String(op.operator_id) !== "0")
    .sort((a, b) => (b.count ?? 0) - (a.count ?? 0));

  const finalOperators = unknownOperator
    ? [{ ...unknownOperator, operator_name: "Independent" }, ...validOperators]
    : validOperators;

  const hasActiveFilter =
    activeFilters.region.length > 0 || activeFilters.operator.trim() !== "";

  return (
    <aside
      className={`fixed top-14 right-0 bottom-0 w-full sm:w-[390px] bg-[#080D16]/90 backdrop-blur-2xl border-l border-amber-500/25 shadow-[-12px_0_40px_rgba(0,0,0,0.75)] flex flex-col z-40 transition-transform duration-300 ease-out ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Slide-Over Header with Close (X) Button */}
      <div className="px-5 py-3.5 border-b border-slate-800/90 flex items-center justify-between bg-[#030712]/60">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-amber-400 uppercase">
            INTELLIGENCE DRAWER
          </p>
          <p className="text-xs text-slate-300 font-medium">
            {selectedStation ? "Selected Node Telemetry" : "Grid Overview & Controls"}
          </p>
        </div>

        <button
          onClick={onClose}
          title="Close Intelligence Panel"
          aria-label="Close Intelligence Panel"
          className="w-8 h-8 rounded-lg border border-slate-700 bg-[#080D16] text-slate-300 hover:text-amber-400 hover:border-amber-500 flex items-center justify-center text-sm transition cursor-pointer"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
        {/* SELECTED STATION TELEMETRY CARD (Triggered by clicking a map marker) */}
        {selectedStation && (
          <div className="rounded-xl border border-amber-500/50 bg-amber-500/10 p-4 shadow-[0_0_20px_rgba(245,158,11,0.15)] animate-slide-in">
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-bold">
                ACTIVE NODE #{selectedStation.id}
              </span>
              <button
                onClick={onClearStation}
                className="text-[11px] font-mono text-amber-300 hover:underline cursor-pointer"
              >
                Clear
              </button>
            </div>

            <h2 className="text-base font-bold text-white leading-snug mb-3">
              {selectedStation.name}
            </h2>

            <div className="space-y-2 text-xs border-t border-amber-500/20 pt-2.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Operator</span>
                <span className="text-amber-300 font-medium text-right">
                  {selectedStation.operator_name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Region / Country</span>
                <span className="text-white text-right">
                  {selectedStation.country_name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Access Status</span>
                <span className="text-emerald-400 font-mono text-[11px]">
                  {getUsageLabel(selectedStation.usage_type)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Coordinates</span>
                <span className="text-slate-200 font-mono text-[11px]">
                  {selectedStation.lat.toFixed(4)}, {selectedStation.lng.toFixed(4)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* FILTER CONTEXT INDICATOR */}
        <div className="rounded-lg border border-slate-800 bg-[#030712]/80 px-3.5 py-2.5 flex items-center justify-between text-xs">
          <span className="text-slate-400 font-mono text-[10px] uppercase">
            Filter Context
          </span>
          <span className="text-amber-400 font-mono text-[11px]">
            {hasActiveFilter
              ? `Filtered (${activeFilters.region.length ? "Region" : ""}${
                  activeFilters.region.length && activeFilters.operator ? " + " : ""
                }${activeFilters.operator ? `"${activeFilters.operator}"` : ""})`
              : "Global Unfiltered View"}
          </span>
        </div>

        {/* SECTION A — NETWORK METRICS */}
        <div>
          <p className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-3">
            SECTION A — CHARGING STATISTICS
          </p>

          <div className="grid grid-cols-2 gap-3">
            <MetricCard
              label="Total Stations"
              value={(metrics.total_stations ?? 0).toLocaleString()}
              accent="amber"
            />
            <MetricCard
              label="Public Access Nodes"
              value={(metrics.dc_fast ?? 0).toLocaleString()}
            />
            <MetricCard
              label="Active Operators"
              value={(metrics.operators ?? 0).toLocaleString()}
            />
            <MetricCard
              label="Avg Nodes / Country"
              value={(metrics.countries ?? 0).toLocaleString()}
            />
          </div>
        </div>

        {/* SECTION B — NETWORK INSIGHTS */}
        <div className="border-t border-slate-800/90 pt-5">
          <p className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-2">
            SECTION B — NETWORK INSIGHTS
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            Click any amber station node on the full-screen map to inspect live coordinates, operator ownership, and access classification without interrupting spatial navigation.
          </p>
        </div>

        {/* SECTION C — TOP OPERATORS */}
        <div className="border-t border-slate-800/90 pt-5">
          <p className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-3">
            SECTION C — TOP RAIL OPERATORS
          </p>

          {finalOperators.length === 0 ? (
            <p className="text-xs text-slate-500">No operator records available</p>
          ) : (
            <div className="space-y-2">
              {finalOperators.map((op, i) => {
                let label = op.operator_name;
                if (!label || label.trim() === "") {
                  label =
                    String(op.operator_id) === "0"
                      ? "Independent / Unassigned"
                      : String(op.operator_id);
                }

                return (
                  <div
                    key={i}
                    className="flex justify-between items-center text-xs bg-[#030712]/70 border border-slate-800/70 px-3 py-2 rounded-lg"
                  >
                    <span className="text-slate-200 truncate pr-2">{label}</span>
                    <span className="text-amber-400 font-mono font-semibold">
                      {(op.count ?? 0).toLocaleString()}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* SECTION D — DATA CONTROLS */}
        <div className="border-t border-slate-800/90 pt-5">
          <p className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-3">
            SECTION D — DATA CONTROLS
          </p>

          <div className="flex gap-3">
            <button
              onClick={onRefresh}
              className="flex-1 font-mono text-[11px] border border-amber-500/40 bg-amber-500/10 text-amber-300 px-3 py-2 rounded-lg hover:bg-amber-500 hover:text-slate-950 font-semibold transition cursor-pointer"
            >
              REFRESH
            </button>

            <a
              href={`${API}/api/stations/csv`}
              target="_blank"
              className="flex-1 font-mono text-[11px] border border-slate-700 bg-[#030712] text-slate-200 px-3 py-2 rounded-lg text-center hover:border-amber-500 hover:text-amber-400 transition"
            >
              DOWNLOAD CSV
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}

function MetricCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "amber";
}) {
  return (
    <div className="bg-[#030712]/90 border border-slate-800 rounded-xl p-3">
      <p
        className={`text-base font-bold font-mono ${
          accent === "amber" ? "text-amber-400" : "text-white"
        }`}
      >
        {value}
      </p>
      <p className="text-[11px] text-slate-400 mt-1">{label}</p>
    </div>
  );
}
