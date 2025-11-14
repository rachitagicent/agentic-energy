"use client";
import FilterFooter from "@/components/FilterFooter";
import Sidebar from "@/components/sidebar";
import FiltersHeader from "@/components/FiltersHeader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-[#080a12] text-white overflow-hidden">
      {/* Sidebar */}
      <div className="relative w-full md:w-[22%] overflow-x-auto h-dvh bg-slate-900">
        <Sidebar />
      </div>

      {/* Content */}
      <main className="w-full md:w-[78%] relative">
        <FiltersHeader />

        <div className="flex-1 p-8 overflow-y-auto">{children}</div>

        <div className="absolute w-full bottom-0 left-0 right-0">
          <FilterFooter />
        </div>
      </main>
    </div>
  );
}
