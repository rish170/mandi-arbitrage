"use client";

import React, { useState } from "react";
import { ArrowUpDown, Crown, MapPin, AlertCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { CompareResultItem } from "@/lib/api";
import { formatCurrency, formatDistance } from "@/lib/format";
import { getLocalizedDistrict, getLocalizedState } from "@/lib/districts";

interface ResultsTableProps {
  results: CompareResultItem[];
}

type SortField = "rank" | "net_q" | "road_km" | "price_q";
type SortDirection = "asc" | "desc";

export function ResultsTable({ results }: ResultsTableProps) {
  const { t, lang } = useI18n();

  const [sortField, setSortField] = useState<SortField>("rank");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection(field === "rank" || field === "road_km" ? "asc" : "desc");
    }
  };

  const sortedResults = [...results].sort((a, b) => {
    let diff = 0;
    if (sortField === "rank") {
      diff = a.rank - b.rank;
    } else if (sortField === "net_q") {
      diff = parseFloat(a.breakdown.net_q) - parseFloat(b.breakdown.net_q);
    } else if (sortField === "road_km") {
      diff = a.distance.road_km - b.distance.road_km;
    } else if (sortField === "price_q") {
      diff = parseFloat(a.breakdown.price_q) - parseFloat(b.breakdown.price_q);
    }
    return sortDirection === "asc" ? diff : -diff;
  });

  const distUnit = t("results.distanceUnit", "km");

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Desktop Table View (>= 768px): Compact, table-fixed, zero horizontal scroll */}
      <div className="hidden md:block w-full rounded-2xl glass border border-glass-border/40 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs border-collapse table-fixed">
          <thead>
            <tr className="border-b border-glass-border/40 bg-black/5 dark:bg-white/5 text-ink-muted uppercase tracking-wider font-semibold text-[10px] lg:text-[11px]">
              {/* 1. Rank (7%) */}
              <th
                scope="col"
                className="w-[7%] py-3 px-2 text-center cursor-pointer select-none hover:text-ink"
                onClick={() => handleSort("rank")}
              >
                <div className="flex items-center justify-center gap-0.5">
                  <span>{t("results.rank")}</span>
                  <ArrowUpDown className="w-2.5 h-2.5 shrink-0" />
                </div>
              </th>

              {/* 2. Mandi (21%) */}
              <th scope="col" className="w-[21%] py-3 px-2.5 text-left">
                {t("results.mandi")}
              </th>

              {/* 3. Distance (9%) */}
              <th
                scope="col"
                className="w-[9%] py-3 px-2 text-right cursor-pointer select-none hover:text-ink"
                onClick={() => handleSort("road_km")}
              >
                <div className="flex items-center justify-end gap-0.5">
                  <span>{t("results.distance")}</span>
                  <ArrowUpDown className="w-2.5 h-2.5 shrink-0" />
                </div>
              </th>

              {/* 4. Price (9%) */}
              <th
                scope="col"
                className="w-[9%] py-3 px-2 text-right cursor-pointer select-none hover:text-ink"
                onClick={() => handleSort("price_q")}
              >
                <div className="flex items-center justify-end gap-0.5">
                  <span>{t("results.price")}</span>
                  <ArrowUpDown className="w-2.5 h-2.5 shrink-0" />
                </div>
              </th>

              {/* 5. APMC Fee (8%) */}
              <th scope="col" className="w-[8%] py-3 px-2 text-right">
                {t("results.mandiFee")}
              </th>

              {/* 6. Transport Cost (8%) */}
              <th scope="col" className="w-[8%] py-3 px-2 text-right">
                {t("results.transportCost")}
              </th>

              {/* 7. Quality Cut (8%) */}
              <th scope="col" className="w-[8%] py-3 px-2 text-right">
                {t("results.qualityCut")}
              </th>

              {/* 8. Net / Q (11%) */}
              <th
                scope="col"
                className="w-[11%] py-3 px-2 text-right cursor-pointer select-none hover:text-ink"
                onClick={() => handleSort("net_q")}
              >
                <div className="flex items-center justify-end gap-0.5">
                  <span>{t("results.netPerQ")}</span>
                  <ArrowUpDown className="w-2.5 h-2.5 shrink-0" />
                </div>
              </th>

              {/* 9. Total Net (11%) */}
              <th scope="col" className="w-[11%] py-3 px-2 text-right">
                {t("results.netTotal")}
              </th>

              {/* 10. vs Nearest (8%) */}
              <th scope="col" className="w-[8%] py-3 px-2 text-right">
                {t("results.deltaVsNearest")}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-glass-border/30">
            {sortedResults.map((item) => {
              const deltaNum = parseFloat(item.vs_nearest.delta_q);
              const isBest = item.rank === 1;
              const localizedDistrict = getLocalizedDistrict(item.mandi.district, lang);
              const localizedState = getLocalizedState(item.mandi.state, lang);

              return (
                <tr
                  key={item.mandi.id}
                  className={`border-b border-glass-border/20 transition-colors hover:bg-forest/5 ${
                    isBest ? "bg-wheat/5 font-medium" : ""
                  }`}
                >
                  {/* 1. Rank */}
                  <td className="w-[7%] py-2.5 px-2 text-center tabular-nums font-semibold text-ink">
                    <div className="flex items-center justify-center gap-1">
                      {isBest ? (
                        <>
                          <Crown className="w-3.5 h-3.5 text-wheat shrink-0" />
                          <span className="glass glass-pill px-1.5 py-0.2 text-[9px] font-bold text-wheat-ink border-wheat/30 shrink-0">
                            {t("results.bestBadgeShort", "BEST")}
                          </span>
                        </>
                      ) : (
                        <span>{item.rank}</span>
                      )}
                    </div>
                  </td>

                  {/* 2. Mandi & District */}
                  <td className="w-[21%] py-2.5 px-2.5">
                    <div className="flex flex-col overflow-hidden">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-semibold text-ink truncate text-[11px] lg:text-xs">
                          {item.mandi.name}
                        </span>
                        {item.is_nearest && (
                          <span className="glass glass-pill px-1.5 py-0.2 text-[9px] text-forest font-semibold border-forest/30 shrink-0">
                            {t("results.nearestBadge")}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-ink-muted truncate">
                        {localizedDistrict}, {localizedState}
                      </span>
                    </div>
                  </td>

                  {/* 3. Distance */}
                  <td className="w-[9%] py-2.5 px-2 text-right tabular-nums">
                    <div className="flex flex-col items-end">
                      <span className="text-ink font-medium text-[11px] lg:text-xs">
                        {formatDistance(item.distance.road_km, distUnit)}
                      </span>
                      {item.distance.source === "haversine_fallback" && (
                        <span className="text-[9px] text-clay font-medium inline-flex items-center gap-0.5">
                          <AlertCircle className="w-2.5 h-2.5 shrink-0" />
                          <span>({t("results.fallbackTag")})</span>
                        </span>
                      )}
                    </div>
                  </td>

                  {/* 4. Mandi Price */}
                  <td className="w-[9%] py-2.5 px-2 text-right tabular-nums">
                    <div className="flex flex-col items-end">
                      <span className="text-ink font-semibold text-[11px] lg:text-xs">
                        {formatCurrency(item.price.value)}
                      </span>
                      <span className="text-[9px] text-ink-muted">
                        {item.price.arrival_date}
                        {item.price.is_stale && (
                          <span className="ml-0.5 text-clay font-medium">
                            ({t("results.staleTag")})
                          </span>
                        )}
                      </span>
                    </div>
                  </td>

                  {/* 5. APMC Fee */}
                  <td className="w-[8%] py-2.5 px-2 text-right tabular-nums text-clay font-medium text-[11px] lg:text-xs">
                    -{formatCurrency(item.breakdown.mandi_fee_q)}
                  </td>

                  {/* 6. Transport Cost */}
                  <td className="w-[8%] py-2.5 px-2 text-right tabular-nums text-clay font-medium text-[11px] lg:text-xs">
                    -{formatCurrency(item.breakdown.transport_q)}
                  </td>

                  {/* 7. Quality Cut */}
                  <td className="w-[8%] py-2.5 px-2 text-right tabular-nums text-soil font-medium text-[11px] lg:text-xs">
                    {parseFloat(item.breakdown.quality_cut_q) > 0
                      ? `-${formatCurrency(item.breakdown.quality_cut_q)}`
                      : "₹0.00"}
                  </td>

                  {/* 8. Net per quintal */}
                  <td className="w-[11%] py-2.5 px-2 text-right tabular-nums font-bold text-forest text-xs lg:text-sm">
                    {formatCurrency(item.breakdown.net_q)}
                  </td>

                  {/* 9. Total Net */}
                  <td className="w-[11%] py-2.5 px-2 text-right tabular-nums font-bold text-ink text-[11px] lg:text-xs">
                    {formatCurrency(item.breakdown.net_total)}
                  </td>

                  {/* 10. Delta vs Nearest */}
                  <td className="w-[8%] py-2.5 px-2 text-right tabular-nums font-semibold text-[11px] lg:text-xs">
                    {item.is_nearest ? (
                      <span className="text-ink-muted font-normal text-[10px]">
                        — ({t("results.nearestBadge")})
                      </span>
                    ) : deltaNum > 0 ? (
                      <span className="text-forest">
                        +{formatCurrency(item.vs_nearest.delta_q)}
                      </span>
                    ) : (
                      <span className="text-clay">
                        {formatCurrency(item.vs_nearest.delta_q)}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Glass Cards (< 768px) */}
      <div className="md:hidden flex flex-col gap-3">
        {sortedResults.map((item) => {
          const deltaNum = parseFloat(item.vs_nearest.delta_q);
          const isBest = item.rank === 1;
          const localizedDistrict = getLocalizedDistrict(item.mandi.district, lang);
          const localizedState = getLocalizedState(item.mandi.state, lang);

          return (
            <div
              key={item.mandi.id}
              className={`glass p-4 flex flex-col gap-3 border ${
                isBest ? "border-wheat/40 bg-wheat/5" : "border-glass-border/40"
              }`}
            >
              {/* Card Header: Rank & Mandi Name */}
              <div className="flex items-start justify-between gap-2 border-b border-glass-border/30 pb-2.5">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {isBest && <Crown className="w-4 h-4 text-wheat inline-block shrink-0" />}
                    <span className="font-bold text-base text-ink">{item.mandi.name}</span>
                    {isBest && (
                      <span className="glass glass-pill px-2 py-0.5 text-[10px] font-bold text-wheat-ink border-wheat/30 whitespace-nowrap shrink-0">
                        {t("results.bestBadge")}
                      </span>
                    )}
                    {item.is_nearest && (
                      <span className="glass glass-pill px-2 py-0.5 text-[10px] text-forest font-semibold border-forest/30 whitespace-nowrap shrink-0">
                        {t("results.nearestBadge")}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-ink-muted">
                    {localizedDistrict}, {localizedState}
                  </span>
                </div>
                <div className="text-right flex flex-col items-end">
                  <span className="text-xs font-semibold text-ink-muted">
                    {t("results.rank")} #{item.rank}
                  </span>
                  <span className="text-xs text-ink-muted flex items-center gap-0.5 whitespace-nowrap">
                    <MapPin className="w-3 h-3 shrink-0" />
                    {formatDistance(item.distance.road_km, distUnit)}
                  </span>
                </div>
              </div>

              {/* Card Body: Modal Price & NET Realization */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-ink-muted block">{t("results.grossPrice")}</span>
                  <span className="font-semibold text-ink tabular-nums">
                    {formatCurrency(item.price.value)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-ink-muted block">{t("results.netPerQ")}</span>
                  <span className="font-bold text-forest text-sm tabular-nums">
                    {formatCurrency(item.breakdown.net_q)}
                  </span>
                </div>
                <div>
                  <span className="text-ink-muted block">
                    {t("results.mandiFee")} + {t("results.transportCost")}
                  </span>
                  <span className="text-clay tabular-nums font-medium">
                    -{formatCurrency(parseFloat(item.breakdown.mandi_fee_q) + parseFloat(item.breakdown.transport_q))}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-ink-muted block">{t("results.netTotal")}</span>
                  <span className="font-bold text-ink tabular-nums">
                    {formatCurrency(item.breakdown.net_total)}
                  </span>
                </div>
              </div>

              {/* Delta vs Nearest */}
              {!item.is_nearest && (
                <div className="bg-black/5 dark:bg-white/5 rounded-xl px-3 py-1.5 flex items-center justify-between text-xs font-medium">
                  <span className="text-ink-muted">{t("results.deltaVsNearest")}:</span>
                  <span className={deltaNum > 0 ? "text-forest font-bold" : "text-clay font-bold"}>
                    {deltaNum > 0 ? `+${formatCurrency(item.vs_nearest.delta_q)}` : formatCurrency(item.vs_nearest.delta_q)} / q
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
