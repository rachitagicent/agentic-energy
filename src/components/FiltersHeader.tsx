"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Filter as FilterIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const filterOptions = {
  Area: ["East Block", "North Block", "South Block", "West Block"],
  Engineer: ["John Doe", "Jane Smith", "Michael Lee"],
  Lease: ["Lease A", "Lease B", "Lease C"],
  Asset: ["Asset 1", "Asset 2", "Asset 3"],
  "Asset Type": ["Pumpjack", "Compressor", "ESP"],
  "Artificial Lift": ["Rod Pump", "ESP", "Gas Lift"],
} as const;

type FilterKey = keyof typeof filterOptions;

export default function FilterHeader() {
  const [selected, setSelected] = useState<Record<FilterKey, string[]>>({
    Area: [],
    Engineer: [],
    Lease: [],
    Asset: [],
    "Asset Type": [],
    "Artificial Lift": [],
  });

  const [search, setSearch] = useState("");
  const [openFilter, setOpenFilter] = useState<FilterKey | null>(null);

  const handleSelect = (filter: FilterKey, value: string) => {
    setSelected((prev) => ({
      ...prev,
      [filter]: prev[filter].includes(value)
        ? prev[filter].filter((v) => v !== value)
        : [...prev[filter], value],
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-[#0b0f19] text-gray-300 border-b border-gray-800 px-6 py-4 flex flex-col md:flex-row md:items-center gap-4 md:gap-8"
    >
      {/* Filters Label */}
      <div className="flex items-center gap-2 text-white font-medium">
        <FilterIcon className="w-4 h-4 text-purple-400" />
        Filters:
      </div>

      {/* All Filter Dropdowns */}
      <div className="flex flex-wrap gap-3">
        {(Object.keys(filterOptions) as FilterKey[]).map((filter) => (
          <Popover
            key={filter}
            open={openFilter === filter}
            onOpenChange={(open) => setOpenFilter(open ? filter : null)}
          >
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="border-gray-700 bg-[#111626] text-white hover:border-purple-500 hover:text-white flex items-center gap-2 transition-all"
              >
                <span className="text-gray-400">{filter}</span>
                <span className="font-semibold text-gray-400">
                  {selected[filter].length > 0
                    ? selected[filter].join(", ")
                    : `All ${filter}`}
                </span>
                <ChevronDown className="w-4 h-4 opacity-70" />
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-64 bg-[#0f1421] border border-gray-800 text-gray-200 shadow-xl rounded-xl">
              <div className="px-3 py-2 border-b border-gray-700 text-sm font-semibold">
                Select {filter}
              </div>

              {/* Search Input */}
              <div className="p-3">
                <Input
                  placeholder={`Search ${filter.toLowerCase()}...`}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-[#111626] border-gray-700 text-white focus-visible:ring-purple-500"
                />
              </div>

              {/* Options List */}
              <div className="max-h-40 overflow-y-auto px-3 space-y-2">
                {filterOptions[filter]
                  .filter((value) =>
                    value.toLowerCase().includes(search.toLowerCase())
                  )
                  .map((value) => (
                    <label
                      key={value}
                      className="flex items-center gap-2 text-gray-300 cursor-pointer"
                    >
                      <Checkbox
                        checked={selected[filter].includes(value)}
                        onCheckedChange={() => handleSelect(filter, value)}
                        className="border-purple-400 data-[state=checked]:bg-purple-500"
                      />
                      {value}
                    </label>
                  ))}
              </div>

              {/* Apply Button */}
              <div className="p-3 border-t border-gray-700 mt-2">
                <Button
                  onClick={() => setOpenFilter(null)}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  Apply
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        ))}
      </div>
    </motion.div>
  );
}
