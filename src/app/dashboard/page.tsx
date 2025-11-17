"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  AlertTriangle,
  Gauge,
  ExternalLink,
  Target,
  Droplets,
  Zap,
  CheckCircle,
  DollarSign,
  Wrench,
  Building2,
} from "lucide-react";

interface OverviewProps {
  setActiveModule: (module: string) => void;
}

export default function AssetIntelligencePage() {
  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white font-lexend">
            Asset Intelligence Dashboard
          </h2>
          <p className="text-slate-400">
            Distilling field operations into actionable intelligence
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-slate-400">Live Data</span>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CARD 1 */}
        <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-xl cursor-pointer hover:bg-slate-800/50 transition-all">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Target className="h-6 w-6 text-emerald-400" />
                <div>
                  <CardTitle className="text-white font-lexend">
                    Operational Recommendations
                  </CardTitle>
                  <CardDescription>
                    High-value optimization opportunities
                  </CardDescription>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400 opacity-60" />
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="p-4 bg-slate-800/30 rounded-lg border border-slate-700/50 text-center">
              <div className="text-2xl font-bold text-emerald-400">8</div>
              <div className="text-xs text-slate-400">
                High Confidence Opportunities
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CARD 2 */}
        <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-xl cursor-pointer hover:bg-slate-800/50 transition-all">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-6 w-6 text-amber-400" />
                <div>
                  <CardTitle className="text-white font-lexend">
                    At-Risk Assets
                  </CardTitle>
                  <CardDescription>
                    Early warning failure indicators
                  </CardDescription>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400 opacity-60" />
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="p-4 bg-slate-800/30 rounded-lg border border-slate-700/50 text-center">
              <div className="text-3xl font-bold text-amber-400">12</div>
              <div className="text-sm text-slate-400">
                High-priority assets flagged
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Critical Alerts</span>
                <span className="text-red-400 font-mono">4</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">High Priority</span>
                <span className="text-amber-400 font-mono">8</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CARD 3 */}
        <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-xl cursor-pointer hover:bg-slate-800/50 transition-all">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Activity className="h-6 w-6 text-purple-400" />
                <div>
                  <CardTitle className="text-white font-lexend">
                    Anomaly Feed
                  </CardTitle>
                  <CardDescription>
                    Operational deviations requiring attention
                  </CardDescription>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400 opacity-60" />
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="flex gap-3">
              <div className="text-center p-3 bg-slate-800/20 rounded-lg flex-1">
                <div className="text-lg font-bold text-amber-400">1</div>
                <div className="text-xs text-slate-400">Financial</div>
              </div>

              <div className="text-center p-3 bg-slate-800/20 rounded-lg flex-1">
                <div className="text-lg font-bold text-red-400">2</div>
                <div className="text-xs text-slate-400">Operational</div>
              </div>

              <div className="text-center p-3 bg-slate-800/20 rounded-lg flex-1">
                <div className="text-lg font-bold text-purple-400">0</div>
                <div className="text-xs text-slate-400">Process</div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="p-3 bg-slate-800/30 rounded-lg border border-slate-700/50">
                <Badge className="bg-red-500/20 text-red-400 border-red-500/40">
                  CRITICAL
                </Badge>
                <p className="text-sm text-white mt-2">
                  Lease Operating Expense was 22% over budget yesterday.
                </p>
              </div>

              <div className="p-3 bg-slate-800/30 rounded-lg border border-slate-700/50">
                <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/40">
                  CRITICAL
                </Badge>
                <p className="text-sm text-white mt-2">
                  Chemical injection pump is offline for 12 hours.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CARD 4 */}
        <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-xl">
          <CardHeader>
            <div className="flex items-center space-x-3">
              <Gauge className="h-6 w-6 text-emerald-400" />
              <div>
                <CardTitle className="text-white font-lexend">
                  Field Health KPIs
                </CardTitle>
                <CardDescription>
                  High-level performance overview
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-800/20 rounded-lg">
                <div className="text-lg font-bold text-white">13,000</div>
                <div className="text-xs text-slate-400">
                  Total Oil Production
                </div>
                <Droplets className="h-5 w-5 text-emerald-400 mt-2" />
              </div>

              <div className="p-3 bg-slate-800/20 rounded-lg">
                <div className="text-lg font-bold text-white">9.2</div>
                <div className="text-xs text-slate-400">
                  Total Gas Production (mmcf/d)
                </div>
                <Zap className="h-5 w-5 text-emerald-400 mt-2" />
              </div>

              <div className="p-3 bg-slate-800/20 rounded-lg">
                <div className="text-lg font-bold text-white">6,400</div>
                <div className="text-xs text-slate-400">Produced Water</div>
                <CheckCircle className="h-5 w-5 text-emerald-400 mt-2" />
              </div>

              <div className="p-3 bg-slate-800/20 rounded-lg">
                <div className="text-lg font-bold text-white">$12.5 / BOE</div>
                <div className="text-xs text-slate-400">Field LOE</div>
                <DollarSign className="h-5 w-5 text-amber-400 mt-2" />
              </div>

              <div className="p-3 bg-slate-800/20 rounded-lg">
                <div className="text-lg font-bold text-white">128</div>
                <div className="text-xs text-slate-400">Total Wells</div>
                <Wrench className="h-5 w-5 text-purple-400 mt-2" />
              </div>

              <div className="p-3 bg-slate-800/20 rounded-lg">
                <div className="text-lg font-bold text-white">19</div>
                <div className="text-xs text-slate-400">Facilities</div>
                <Building2 className="h-5 w-5 text-purple-400 mt-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
