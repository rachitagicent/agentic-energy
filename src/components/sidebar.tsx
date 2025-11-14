"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full h-full  border-r border-gray-800 p-6 flex flex-col"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <Image src="/logo.png" alt="AI Visualization" width={150} height={75} />
      </div>

      {/* Menu Links */}
      <div className="flex flex-col gap-1 pr-1 h-[76vh] overflow-auto">
        {menuItems.map((item, i) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={i}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
                isActive
                  ? "bg-linear-to-r from-purple-600 to-pink-600"
                  : "hover:bg-[#1a1b24]"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.title}</span>
            </Link>
          );
        })}
      </div>

      <Button className="w-full justify-start space-x-3 px-6 py-6 h-auto text-white mt-4">
        <User className="h-4 w-4" />
        <span className="text-sm whitespace-normal leading-tight text-left flex-1">
          testuser@testcompany.com
        </span>
      </Button>
    </motion.aside>
  );
}
