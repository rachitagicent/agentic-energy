"use client";

import { useState } from "react";
import { Filter, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";

// Dummy Data
const dummyAreas = ["North", "South", "East", "West"];
const dummyEngineers = ["John", "David", "Sam", "Alex"];
const dummyLeases = ["Lease 01", "Lease 02", "Lease 03"];
const dummyAssets = ["Pump", "Motor", "Valve"];
const dummyAssetTypes = ["Mechanical", "Electrical"];
const dummyArtificialLift = ["ESP", "Rod Pump", "Gas Lift"];

interface MultiSelectProps {
  label: string;
  keyName: string;
  options: string[];
  inline?: boolean; // when true, render options directly (for mobile)
  // pass global handlers/state via closure (we're inside same component)
}

export default function FilterBanner() {
  const [open, setOpen] = useState<string | null>(null); // for desktop popovers
  const [globalSearch, setGlobalSearch] = useState(""); // search string used inside popovers
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (key: string, option: string) => {
    setSelected((prev) => {
      const old = prev[key] || [];
      const exists = old.includes(option);
      return {
        ...prev,
        [key]: exists ? old.filter((o) => o !== option) : [...old, option],
      };
    });
  };

  const clearAll = () => setSelected({});

  // MultiSelect component used for desktop (popover) and mobile (inline)
  const MultiSelect = ({
    label,
    keyName,
    options,
    inline = false,
  }: MultiSelectProps) => {
    const selectedValues = selected[keyName] || [];
    const [localSearch, setLocalSearch] = useState(""); // local search per MultiSelect for inline mode

    // choose appropriate search text: use localSearch when inline, else use globalSearch
    const search = inline ? localSearch : globalSearch;

    const filtered = options.filter((o) =>
      o.toLowerCase().includes(search.toLowerCase())
    );

    if (inline) {
      // Inline mobile rendering (search + list)
      return (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Label className="text-sm text-slate-300">{label}</Label>
            <span className="text-xs text-slate-300">
              {selectedValues.length > 0 ? `${selectedValues.length}` : ""}
            </span>
          </div>

          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder={`Search ${label}...`}
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="h-9 pl-9 text-sm bg-slate-800 border-slate-600 text-slate-300"
            />
          </div>

          <div className="max-h-48 overflow-auto p-1 border border-slate-700 rounded">
            {filtered.length === 0 && (
              <div className="text-xs text-slate-400 p-2">No results</div>
            )}

            {filtered.map((option) => (
              <label
                key={option}
                className="flex items-center gap-2 p-2 hover:bg-slate-800/50 rounded cursor-pointer"
              >
                <Checkbox
                  checked={selectedValues.includes(option)}
                  onCheckedChange={() => handleSelect(keyName, option)}
                />
                <span className="text-sm text-slate-200">{option}</span>
              </label>
            ))}
          </div>
        </div>
      );
    }

    // Desktop rendering using Popover
    return (
      <div className="flex items-center gap-1.5 scale-90">
        <Label className="text-base text-slate-300">{label}</Label>

        <Popover
          open={open === keyName}
          onOpenChange={() => setOpen(open === keyName ? null : keyName)}
        >
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="h-8 bg-slate-800/40 border-slate-600/50 text-base text-slate-300 min-w-[130px] flex justify-between"
            >
              {selectedValues.length > 0
                ? `${selectedValues.length} selected`
                : `All ${label}`}

              {selectedValues.length > 0 && (
                <Badge className="h-4 w-4 p-0 flex items-center justify-center text-[10px]">
                  {selectedValues.length}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>

          <PopoverContent className="w-64 p-0 bg-slate-900 text-white border-slate-700">
            {/* Search */}
            <div className="p-2 border-b border-slate-700">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-slate-400" />
                <Input
                  placeholder="Search..."
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  className="h-7 pl-7 text-xs bg-slate-800 border-slate-600 text-slate-300"
                />
              </div>
            </div>

            {/* Options */}
            <div className="max-h-52 overflow-auto p-2">
              {filtered.map((option) => (
                <div
                  className="flex items-center gap-2 p-2 hover:bg-slate-800/50 rounded cursor-pointer"
                  key={option}
                  onClick={() => handleSelect(keyName, option)}
                >
                  <Checkbox checked={selectedValues.includes(option)} />
                  <span className="text-xs">{option}</span>
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    );
  };

  const hasFilters = Object.values(selected).some((arr) => arr.length > 0);

  return (
    <div className="sticky top-0 z-40 bg-slate-950 border-b border-slate-700 px-4 py-3 backdrop-blur-xl">
      {/* Mobile Toggle header */}
      <div className="flex items-center justify-end lg:justify-between lg:hidden">
        <div className="hidden lg:flex items-center gap-2 text-slate-300">
          <Filter className="h-4 w-4 text-slate-400" />
          <Label className="text-sm font-medium">Filters</Label>
        </div>
        <div className="flex items-center gap-2">
          {hasFilters && (
            <Button
              variant="ghost"
              className="h-8 text-xs text-red-300 hover:text-red-400"
              onClick={clearAll}
            >
              <X className="h-3 w-3 mr-1" /> Reset
            </Button>
          )}
          <Button
            variant="outline"
            className="h-8 text-xs bg-slate-800/50 border-slate-600"
            onClick={() => setMobileOpen((s) => !s)}
          >
            <Filter className="h-4 w-4 text-slate-400" />
            <Label className="text-sm font-medium">Filters</Label>
          </Button>
        </div>
      </div>

      {/* Mobile Panel: INLINE controls (no popovers) */}
      {mobileOpen && (
        <div className="mt-3 flex flex-col gap-4 lg:hidden bg-slate-800/40 p-4 rounded-xl border border-slate-700 h-[90vh] overflow-auto">
          <MultiSelect
            label="Area"
            keyName="areas"
            options={dummyAreas}
            inline
          />
          <MultiSelect
            label="Engineer"
            keyName="engineers"
            options={dummyEngineers}
            inline
          />
          <MultiSelect
            label="Lease"
            keyName="leases"
            options={dummyLeases}
            inline
          />
          <MultiSelect
            label="Asset"
            keyName="assets"
            options={dummyAssets}
            inline
          />
          <MultiSelect
            label="Asset Type"
            keyName="assetTypes"
            options={dummyAssetTypes}
            inline
          />
          <MultiSelect
            label="Artificial Lift"
            keyName="artificialLift"
            options={dummyArtificialLift}
            inline
          />

          <div className="flex items-center gap-2">
            <Button className="flex-1" onClick={() => setMobileOpen(false)}>
              Apply
            </Button>
            <Button variant="ghost" onClick={clearAll}>
              Clear
            </Button>
          </div>
        </div>
      )}

      {/* Desktop Filters (popover-based) */}
      <div className="hidden lg:flex items-center gap-6">
        <div className="flex items-center gap-2 text-slate-300">
          <Filter className="h-4 w-4 text-slate-400" />
          <Label className="text-sm font-medium">Filters:</Label>
        </div>

        <div className="flex flex-wrap gap-4 flex-1">
          <MultiSelect label="Area" keyName="areas" options={dummyAreas} />
          <MultiSelect
            label="Engineer"
            keyName="engineers"
            options={dummyEngineers}
          />
          <MultiSelect label="Lease" keyName="leases" options={dummyLeases} />
          <MultiSelect label="Asset" keyName="assets" options={dummyAssets} />
          <MultiSelect
            label="Asset Type"
            keyName="assetTypes"
            options={dummyAssetTypes}
          />
          <MultiSelect
            label="Artificial Lift"
            keyName="artificialLift"
            options={dummyArtificialLift}
          />

          {hasFilters && (
            <Button
              variant="ghost"
              className="h-7 text-xs text-red-300 hover:text-red-400"
              onClick={clearAll}
            >
              <X className="h-3 w-3 mr-1" /> Reset All
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
