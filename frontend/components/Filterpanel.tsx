"use client";

import { useState, useMemo, useRef, useEffect } from "react";

type FilterState = {
  level: string;
  region: string[];
  operator: string;
};

type CountryOption = {
  country_id: number;
  country_name: string;
};

type Props = {
  filters?: FilterState;
  onChange?: (filters: FilterState) => void;
  countryOptions?: CountryOption[];
};

export default function FilterPanel({
  filters = { level: "ALL", region: [], operator: "" },
  onChange = () => {},
  countryOptions = [],
}: Props) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredCountries = useMemo(() => {
    return countryOptions.filter((c) =>
      c.country_name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [countryOptions, searchTerm]);

  const toggleCountry = (id: string) => {
    onChange({
      ...filters,
      region: filters.region.includes(id) ? [] : [id],
    });
  };

  const selectedCount = filters.region.length;

  const selectedLabel = useMemo(() => {
    if (selectedCount === 0) return "Filter by Country";

    const selected = countryOptions.find(
      (c) => String(c.country_id) === filters.region[0]
    );

    return selected?.country_name || "Filter by Country";
  }, [filters.region, countryOptions, selectedCount]);

  return (
    <div className="glass px-3.5 py-2.5 rounded-xl flex flex-wrap gap-2.5 items-center z-30">
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`text-xs px-3 py-1.5 rounded-lg w-52 text-left flex justify-between items-center transition ${
            selectedCount > 0
              ? "bg-[#030712]/90 border border-amber-500 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.35)]"
              : "bg-[#030712]/80 border border-slate-800 text-slate-200 hover:border-amber-500/50"
          }`}
        >
          <span className="truncate">{selectedLabel}</span>
          <span className="text-[10px] opacity-60">{isOpen ? "▲" : "▼"}</span>
        </button>

        {isOpen && (
          <div className="absolute top-11 left-0 w-64 bg-[#080D16]/95 backdrop-blur-xl border border-amber-500/30 rounded-xl shadow-2xl flex flex-col overflow-hidden animate-slide-in">
            <input
              autoFocus
              placeholder="Search countries..."
              className="p-2.5 text-xs bg-[#0F172A] border-b border-slate-800 outline-none text-white placeholder-slate-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className="max-h-60 overflow-y-auto p-1">
              {filteredCountries.map((c) => {
                const id = String(c.country_id);
                return (
                  <label
                    key={id}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-amber-500/10 cursor-pointer text-xs text-slate-200 rounded-lg"
                  >
                    <input
                      type="checkbox"
                      checked={filters.region.includes(id)}
                      onChange={() => toggleCountry(id)}
                      className="accent-amber-500"
                    />
                    {c.country_name}
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <input
        placeholder="Search operator..."
        value={filters.operator}
        onChange={(e) => onChange({ ...filters, operator: e.target.value })}
        className={`text-xs px-3 py-1.5 rounded-lg w-48 outline-none transition-all duration-200 ${
          filters.operator && filters.operator !== ""
            ? "bg-[#030712]/90 border border-amber-500 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.35)]"
            : "bg-[#030712]/80 border border-slate-800 text-slate-200 placeholder-slate-500 focus:border-amber-500/60"
        }`}
      />
    </div>
  );
}
