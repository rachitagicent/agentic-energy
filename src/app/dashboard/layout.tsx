"use client";
import Sidebar from "../../components/sidebar";
import FiltersHeader from "@/components/FiltersHeader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-[#080a12] text-white overflow-hidden">
      {/* Sidebar */}
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        <FiltersHeader />
        {children}
      </main>
    </div>
  );
}
