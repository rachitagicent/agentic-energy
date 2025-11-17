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
    <div className="min-h-screen flex bg-[#080a12] text-white">
      {/* Sidebar */}
      <Sidebar />
      {/* Main Content */}
      <main className="w-full lg:w-[78%] relative">
        <FiltersHeader />

        <div className="flex-1 p-8 overflow-y-auto">{children}</div>

        <div className="sticky bottom-0 w-full">
          <FilterFooter />
        </div>
      </main>
    </div>
  );
}
