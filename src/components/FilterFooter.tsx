"use client";

import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
} from "../components/ui/select";

import { X, TrendingUp, Download } from "lucide-react";

export default function FilterFooter() {
  // ⚠️ FRONTEND DUMMY VALUES (NO BACKEND LOGIC)
  const hasFilters = false;

  const allSelectedFilters = [
    { key: "area", value: "Texas", label: "Area" },
    { key: "engineer", value: "John", label: "Engineer" },
  ];

  return (
    <div className=" bg-slate-900 text-white">
      {/* FOOTER BAR */}
      <div className="sticky bottom-0 z-40 bg-slate-900/95 backdrop-blur-xl">
        <div className="px-6 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* SELECTED FILTERS */}
            <div className="flex items-center gap-2 flex-wrap flex-1">
              {hasFilters ? (
                allSelectedFilters.map((filter, index) => (
                  <Badge
                    key={`${filter.key}-${filter.value}-${index}`}
                    variant="secondary"
                    className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs py-1 px-2 flex items-center gap-1"
                  >
                    <span className="text-[10px] opacity-70">
                      {filter.label}:
                    </span>
                    {filter.value}
                    <button className="ml-1 hover:bg-emerald-500/20 rounded-full p-0.5">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))
              ) : (
                <span className="text-xs text-slate-400">
                  No filters applied
                </span>
              )}
            </div>

            {/* RIGHT SECTION */}
            <div className="flex items-center gap-3">
              {/* NET/GROSS TOGGLE */}
              <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/40 rounded-lg border border-slate-700/50">
                <Label className="text-xs text-slate-400 whitespace-nowrap">
                  Net
                </Label>
                <Switch className="data-[state=checked]:bg-emerald-400" />
              </div>

              {/* PRICE TICKER */}
              <div className="flex items-center gap-3 px-3 py-1.5 bg-slate-800/40 rounded-lg border border-slate-700/50">
                <TrendingUp className="h-4 w-4 text-emerald-400" />
                <div className="flex items-center gap-2">
                  <Select defaultValue="WTI">
                    <SelectTrigger className="h-7 w-[100px] text-xs bg-transparent border-slate-600/50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800/95 backdrop-blur-xl border-slate-600/50 z-50 text-white">
                      <SelectItem value="WTI">WTI</SelectItem>
                      <SelectItem value="Brent">Brent</SelectItem>
                      <SelectItem value="Manual">Manual</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="text-xs">
                    <span className="text-slate-400">Oil:</span>
                    <span className="text-emerald-400 font-medium ml-1">
                      $82.40
                    </span>
                  </div>
                  <div className="text-xs">
                    <span className="text-slate-400">Gas:</span>
                    <span className="text-emerald-400 font-medium ml-1">
                      $3.60
                    </span>
                  </div>
                </div>
              </div>

              {/* EXPORT BUTTON */}
              <Button
                size="sm"
                className="h-8 text-xs bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border border-emerald-500/30"
              >
                <Download className="h-3 w-3 mr-1" />
                Filtered Assets
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
