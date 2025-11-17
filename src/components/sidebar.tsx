"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import {
  LayoutDashboard,
  MessageSquare,
  AlertTriangle,
  BrainCircuit,
  Activity,
  Wrench,
  CalendarDays,
  LineChart,
  Map,
  FlaskConical,
  Satellite,
  History,
  Settings,
} from "lucide-react";
import { Button } from "../components/ui/button";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    {
      title: "Asset Intelligence Dashboard",
      icon: LayoutDashboard,
      href: "/dashboard",
    },
    {
      title: "Engineering Assistant",
      icon: MessageSquare,
      href: "/dashboard/engineering-assistant",
    },
    {
      title: "At-Risk Assets",
      icon: AlertTriangle,
      href: "/dashboard/at-risk-assets",
    },
    {
      title: "Operational Recommendations",
      icon: BrainCircuit,
      href: "/dashboard/recommendations",
    },
    { title: "Anomaly Review", icon: Activity, href: "/dashboard/anomaly" },
    {
      title: "Predictive Maintenance",
      icon: Wrench,
      href: "/dashboard/maintenance",
    },
    {
      title: "Operations Calendar",
      icon: CalendarDays,
      href: "/dashboard/calendar",
    },
    {
      title: "Production Forecasting",
      icon: LineChart,
      href: "/dashboard/forecasting",
    },
    { title: "Asset Map", icon: Map, href: "/dashboard/map" },
    { title: "Analysis Lab", icon: FlaskConical, href: "/dashboard/analysis" },
    { title: "Field Intelligence", icon: Satellite, href: "/dashboard/field" },
    {
      title: "Intervention History",
      icon: History,
      href: "/dashboard/history",
    },
    { title: "Settings", icon: Settings, href: "/dashboard/settings" },
  ];

  const [open, setOpen] = useState(false); // mobile sidebar toggle

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        className="block lg:hidden fixed top-3 left-3 z-50"
        onClick={() => setOpen(true)}
      >
        <Menu className="h-7 w-7 text-white" />
      </button>

      {/* Sidebar (Desktop + Mobile) */}
      <div
        className={`mobile-sidebar fixed lg:sticky top-0 left-0 h-full bg-slate-950 z-50 
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0 lg:relative lg:w-[22%]`}
      >
        {/* Close Button for Mobile */}
        <button
          className="lg:hidden absolute top-3 right-3"
          onClick={() => setOpen(false)}
        >
          <X className="h-6 w-6 text-white" />
        </button>

        <motion.aside
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full h-full  border-r border-gray-800 px-4 py-4 flex flex-col"
        >
          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <Image
              src="/logo.png"
              alt="AI Visualization"
              width={150}
              height={75}
            />
          </div>

          {/* Menu Links */}
          <div className="flex flex-col gap-1 pr-1 h-[70vh] overflow-auto">
            {menuItems.map((item, i) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={i}
                  onClick={() => setOpen(false)}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg mx-1 my-1 transition-all ${
                    isActive
                      ? "bg-linear-to-r from-[#0a1a2e] to-[#0f223a] shadow-[0_0_1px_#fff]"
                      : "hover:bg-[#0a1a2e]"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>

          <Button className="w-full justify-start space-x-3 py-3  h-auto text-white mt-3 bg-slate-950">
            <User className="h-4 w-4" />
            <span className="text-sm whitespace-normal leading-tight text-left flex-1">
              testuser@testcompany.com
            </span>
          </Button>
          {/* Sign Out Button */}
          <Button
            variant="destructive"
            className="w-full text-sm bg-red-600 hover:bg-red-700 mt-1"
          >
            Sign Out
          </Button>
        </motion.aside>
      </div>
    </>
  );
}
