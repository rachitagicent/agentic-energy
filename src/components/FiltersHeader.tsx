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

const dummyAreas = ["North", "South", "East", "West"];
const dummyEngineers = ["John", "David", "Sam", "Alex"];
const dummyLeases = ["Lease 01", "Lease 02", "Lease 03"];
const dummyAssets = ["Pump", "Motor", "Valve"];
const dummyAssetTypes = ["Mechanical", "Electrical"];
const dummyArtificialLift = ["ESP", "Rod Pump", "Gas Lift"];

export default function FilterBanner() {
  const [open, setOpen] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Record<string, string[]>>({});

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

  const MultiSelect = ({
    label,
    keyName,
    options,
  }: {
    label: string;
    keyName: string;
    options: string[];
  }) => {
    const selectedValues = selected[keyName] || [];
    const filtered = options.filter((o) =>
      o.toLowerCase().includes(search.toLowerCase())
    );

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
              className="h-9 bg-slate-800/40 border-slate-600/50 text-base text-slate-300 min-w-[130px] flex justify-between"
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

          <PopoverContent className="w-60 p-0 bg-slate-900 text-white border-slate-700">
            {/* Search */}
            <div className="p-2 border-b border-slate-700">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-slate-400" />
                <Input
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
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
    <div className="sticky top-0 z-40 bg-slate-900 border-b border-slate-700 px-6 py-4 backdrop-blur-xl">
      <div className="flex items-center gap-6">
        {/* left icon */}
        <div className="flex items-center gap-2 text-slate-300">
          <Filter className="h-4 w-4 text-slate-400" />
          <Label className="text-sm font-medium">Filters:</Label>
        </div>

        {/* Filter List */}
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
              onClick={() => setSelected({})}
            >
              <X className="h-3 w-3 mr-1" /> Reset All
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
