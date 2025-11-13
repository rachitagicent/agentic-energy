"use client";

import { motion } from "framer-motion";

export default function AssetIntelligencePage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 text-white"
    >
      <h1 className="text-3xl font-bold mb-4">Asset Intelligence Dashboard</h1>

      <p className="text-gray-400 max-w-2xl">
        View key performance metrics, active assets, and operational health
        insights in real-time.
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Active Assets", value: "142" },
          { title: "Critical Alerts", value: "6" },
          { title: "Efficiency Rate", value: "92%" },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#11131d] border border-gray-800 rounded-2xl p-6 shadow-md hover:shadow-purple-700/20 transition-all"
          >
            <h3 className="text-sm text-gray-400">{item.title}</h3>
            <p className="text-2xl font-semibold text-white mt-1">
              {item.value}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
