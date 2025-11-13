"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, BarChart3, Map, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-[#080a12] text-white overflow-hidden flex flex-col">
      {/* ===== Animated Gradient Background ===== */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-blue-900/40 to-black blur-3xl"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* ===== Navbar ===== */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="z-10 flex justify-between items-center px-8 md:px-16 py-6 border-b border-gray-800 backdrop-blur-sm"
      >
        <Image src="/logo.png" alt="AI Visualization" width={150} height={75} />

        <nav className="hidden md:flex gap-8 text-gray-300 text-sm font-medium">
          <a href="#features" className="hover:text-white transition">
            Features
          </a>
          <a href="#about" className="hover:text-white transition">
            About
          </a>
          <a href="#modules" className="hover:text-white transition">
            Modules
          </a>
          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>
        </nav>

        <Button
          asChild
          variant="default"
          className="bg-linear-to-r from-purple-600 to-pink-600 text-white hover:opacity-90"
        >
          <Link href="/auth/login">Sign In</Link>
        </Button>
      </motion.header>

      {/* ===== Hero Section ===== */}
      <main className="z-10 flex flex-col lg:flex-row items-center justify-between flex-1 px-8 md:px-16 py-20 gap-12">
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex-1"
        >
          <motion.h2
            className="text-5xl lg:text-6xl font-extrabold mb-6 leading-tight bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            Unified AI Intelligence for Oil & Gas Operators
          </motion.h2>

          <motion.p
            className="text-gray-400 text-lg max-w-xl mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Integrate production, operations, and financial data into one smart
            platform. Visualize performance, detect anomalies, and receive
            AI-driven recommendations in real-time.
          </motion.p>

          <motion.div
            className="flex gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Button
              asChild
              size="lg"
              className="bg-purple-600 hover:bg-purple-700 text-lg"
            >
              <Link href="/auth/login" className="flex items-center gap-2">
                Get Started <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Hero Image Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex-1 flex justify-center"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="w-full"
          >
            <Image
              src="/banner.png"
              alt="AI Visualization"
              width={400}
              height={400}
              className="w-full"
            />
          </motion.div>
        </motion.div>
      </main>

      <Separator className="my-12 bg-gray-800" />

      {/* ===== Features Section ===== */}
      <section
        id="features"
        className="z-10 py-24 bg-[#0c0d16] border-t border-gray-800 px-8 md:px-16"
      >
        <motion.h3
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-center mb-12"
        >
          Powerful AI-Powered Features
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {[
            {
              icon: <Cpu className="w-12 h-12 mx-auto text-purple-500 mb-4" />,
              title: "AI Agent Framework",
              desc: "Multi-agent reasoning logic for anomaly detection and forecasting.",
            },
            {
              icon: (
                <BarChart3 className="w-12 h-12 mx-auto text-blue-500 mb-4" />
              ),
              title: "Asset Intelligence Dashboard",
              desc: "Real-time KPIs for production, downtime, and cost metrics.",
            },
            {
              icon: <Map className="w-12 h-12 mx-auto text-pink-500 mb-4" />,
              title: "Asset Map Visualization",
              desc: "Interactive map with wells, facilities, and live alerts.",
            },
          ].map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <Card className="bg-[#11121c] border-gray-800 text-white hover:border-purple-600 transition-all">
                <CardContent className="p-8 text-center">
                  {f.icon}
                  <h4 className="text-xl font-semibold mb-2">{f.title}</h4>
                  <p className="text-gray-400">{f.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== Modules Section ===== */}
      <section
        id="modules"
        className="z-10 py-24 bg-[#0c0d16] border-t border-gray-800 px-8 md:px-16"
      >
        <motion.h3
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-12"
        >
          Explore Core Modules
        </motion.h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            "Engineering Assistant",
            "At-Risk Assets",
            "Operational Recommendations",
            "Anomaly Review",
            "Predictive Maintenance",
            "Production Forecasting",
            "Asset Map",
            "Field Intelligence",
            "Intervention History",
          ].map((item, i) => (
            <motion.div
              whileHover={{ scale: 1.05 }}
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="bg-[#11121c] border-gray-800 hover:border-purple-600 transition-all">
                <CardContent className="p-6 text-center">
                  <Sparkles className="w-8 h-8 mx-auto text-purple-400 mb-3" />
                  <h4 className="text-lg font-semibold text-white">{item}</h4>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== CTA Section ===== */}
      <motion.section
        id="contact"
        className="z-10 py-24 bg-gradient-to-r from-purple-900 via-pink-800 to-blue-900 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h3 className="text-4xl font-bold mb-6">
          Ready to Transform Your Operations?
        </h3>
        <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
          Experience the future of AI-driven energy intelligence today.
        </p>
        <Button
          asChild
          size="lg"
          className="bg-white text-black hover:bg-gray-200 font-semibold rounded-xl"
        >
          <Link href="/auth/login">Get Started Now →</Link>
        </Button>
      </motion.section>

      {/* ===== Footer ===== */}
      <footer className="z-10 py-8 text-center text-gray-500 border-t border-gray-800 text-sm">
        © 2025 Agentic Energy • AI-Powered Intelligence Platform
      </footer>
    </div>
  );
}
